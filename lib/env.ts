export function isProduction() {
  return process.env.NODE_ENV === "production";
}

export function shouldSeedDemoData() {
  return process.env.SEED_DEMO_DATA !== "false";
}

export function showDemoLoginHint() {
  return shouldSeedDemoData();
}
