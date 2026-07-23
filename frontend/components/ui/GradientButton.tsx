"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

type GradientButtonProps =
  ButtonHTMLAttributes<HTMLButtonElement> & {
    children: ReactNode;
    loading?: boolean;
    fullWidth?: boolean;
  };

export default function GradientButton({
  children,
  loading = false,
  fullWidth = true,
  className,
  disabled,
  ...props
}: GradientButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={clsx(
        `
        inline-flex
        items-center
        justify-center
        rounded-2xl
        px-6
        py-4
        font-semibold
        text-white
        transition-all
        duration-300
        bg-gradient-to-r
        from-indigo-600
        via-violet-600
        to-cyan-600
        hover:scale-[1.02]
        hover:shadow-xl
        hover:shadow-indigo-700/40
        active:scale-[0.98]
        disabled:cursor-not-allowed
        disabled:opacity-50
        `,
        fullWidth && "w-full",
        className
      )}
    >
      {loading ? (
        <div className="flex items-center gap-3">

          <div
            className="
            h-5
            w-5
            animate-spin
            rounded-full
            border-2
            border-white
            border-t-transparent
            "
          />

          <span>Processing...</span>

        </div>
      ) : (
        children
      )}
    </button>
  );
}