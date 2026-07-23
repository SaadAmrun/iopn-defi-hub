"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

type LoadingButtonProps =
  ButtonHTMLAttributes<HTMLButtonElement> & {
    loading?: boolean;
    children: ReactNode;
    fullWidth?: boolean;
  };

export default function LoadingButton({
  loading = false,
  children,
  className,
  fullWidth = true,
  disabled,
  ...props
}: LoadingButtonProps) {
  return (
    <button
      {...props}
      disabled={loading || disabled}
      className={clsx(
        `
        inline-flex
        items-center
        justify-center
        gap-3
        rounded-2xl
        bg-gradient-to-r
        from-indigo-600
        via-violet-600
        to-cyan-600
        px-6
        py-4
        text-lg
        font-semibold
        text-white
        transition-all
        duration-300
        hover:scale-[1.02]
        hover:shadow-xl
        hover:shadow-indigo-700/30
        active:scale-[0.98]
        disabled:cursor-not-allowed
        disabled:opacity-50
        `,
        fullWidth && "w-full",
        className
      )}
    >
      {loading ? (
        <>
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
          Processing...
        </>
      ) : (
        children
      )}
    </button>
  );
}