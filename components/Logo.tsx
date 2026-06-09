"use client";

import Image from "next/image";

/** Full wordmark aspect ratio (1024×335 source) */
const LOGO_ASPECT = 1024 / 335;

export default function Logo({
  height = 36,
  className = "",
  priority = false,
}: {
  height?: number;
  className?: string;
  priority?: boolean;
}) {
  const width = Math.round(height * LOGO_ASPECT);

  return (
    <Image
      src="/logo.png"
      alt="Trust"
      width={width}
      height={height}
      className={`object-contain ${className}`}
      priority={priority}
    />
  );
}
