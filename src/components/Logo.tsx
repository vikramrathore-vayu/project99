import React from "react";

interface LogoProps {
  variant?: "default" | "light";
  className?: string;
}

/**
 * Official VAYU createX transparent PNG logo (converted from uploaded artwork).
 */
export function Logo({ variant = "default", className = "h-10 w-auto" }: LogoProps) {
  return (
    <img
      src="/images/vayu-logo.png"
      alt="VAYU createX logo"
      className={`${className} object-contain select-none ${
        variant === "light" ? "brightness-0 invert" : ""
      }`}
    />
  );
}
