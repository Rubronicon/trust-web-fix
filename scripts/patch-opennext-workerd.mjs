/**
 * Patch @opennextjs/cloudflare so workerd-specific libsql files (web.mjs) are
 * always copied into the OpenNext bundle. Without this, esbuild fails with:
 *   Could not resolve "@libsql/isomorphic-ws" — ./web.mjs was not found
 *
 * Run automatically from prepare-cloudflare.mjs before opennextjs-cloudflare build.
 */
import fs from "node:fs";
import path from "node:path";

const workerdPath = path.join(
  "node_modules",
  "@opennextjs",
  "cloudflare",
  "dist",
  "cli",
  "build",
  "utils",
  "workerd.js"
);

if (!fs.existsSync(workerdPath)) {
  console.warn("WARN: @opennextjs/cloudflare workerd.js not found — skip patch");
  process.exit(0);
}

let source = fs.readFileSync(workerdPath, "utf8");

if (source.includes("TRUST_EXPLICIT_WORKERD_COPY")) {
  console.log("OpenNext workerd patch already applied");
  process.exit(0);
}

const normalizedMatch = `const match = src.match(isNodeModuleRegex);
            const pkg = match?.groups?.pkg?.replaceAll("\\\\", "/");
            if (pkg && externalPackages.includes(pkg) && hasBuildCondition) {`;

if (!source.includes('if (match?.groups?.pkg && externalPackages.includes(match.groups.pkg) && hasBuildCondition) {')) {
  console.error("ERROR: workerd.js structure changed — manual update needed");
  process.exit(1);
}

source = source.replace(
  `const match = src.match(isNodeModuleRegex);
            if (match?.groups?.pkg && externalPackages.includes(match.groups.pkg) && hasBuildCondition) {`,
  normalizedMatch
);

const explicitCopyBlock = `
    // TRUST_EXPLICIT_WORKERD_COPY: copy serverExternalPackages even when NFT trace misses them
    const serverFnModules = path.join(options.outputDir, "server-functions", "default", "node_modules");
    for (const pkg of externalPackages) {
        if (!pkg || pkg.startsWith(".")) continue;
        const segments = pkg.split("/");
        const src = path.join(options.appPath, "node_modules", ...segments);
        const pkgJsonPath = path.join(src, "package.json");
        if (!fsSync.existsSync(pkgJsonPath)) continue;
        try {
            const pkgJson = JSON.parse(await fs.readFile(pkgJsonPath, "utf8"));
            const { transformed, hasBuildCondition } = transformPackageJson(pkgJson);
            if (!hasBuildCondition) continue;
            const dst = path.join(serverFnModules, ...segments);
            const dstWeb = path.join(dst, "web.mjs");
            if (fsSync.existsSync(dstWeb)) continue;
            logger.debug(\`Explicit workerd copy: \${pkg}\`);
            await fs.mkdir(path.dirname(dst), { recursive: true });
            await fs.cp(src, dst, { recursive: true, force: true });
            await fs.writeFile(path.join(dst, "package.json"), JSON.stringify(transformed), "utf8");
        }
        catch {
            logger.error(\`Failed explicit workerd copy for \${pkg}\`);
        }
    }`;

source = source.replace(
  `        catch {
            logger.error(\`Failed to copy \${src}\`);
        }
    }
}`,
  `        catch {
            logger.error(\`Failed to copy \${src}\`);
        }
    }${explicitCopyBlock}
}`
);

// workerd.js uses fs from promises only — add sync existsSync import
if (!source.includes('import fsSync from "node:fs"')) {
  source = source.replace(
    'import fs from "node:fs/promises";',
    'import fsSync from "node:fs";\nimport fs from "node:fs/promises";'
  );
  source = source.replaceAll("fs.existsSync", "fsSync.existsSync");
}

fs.writeFileSync(workerdPath, source);
console.log("Patched @opennextjs/cloudflare workerd.js for libsql workerd files");
