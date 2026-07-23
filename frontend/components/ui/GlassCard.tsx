"use client";

import { ReactNode } from "react";
import clsx from "clsx";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
};

export default function GlassCard({
  children,
  className,
}: GlassCardProps) {
  return (
    <div
      className={clsx(
        `
        relative
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-white/5
        backdrop-blur-2xl
        shadow-2xl
        transition-all
        duration-300
        hover:border-indigo-500/40
        hover:shadow-indigo-900/30
        `,
        className
      )}
    >
      <div
        className="
        absolute
        inset-0
        bg-gradient-to-br
        from-indigo-500/5
        via-transparent
        to-cyan-500/5
        pointer-events-none
        "
      />

      <div className="relative z-10 p-6">
        {children}
      </div>
    </div>
  );
}