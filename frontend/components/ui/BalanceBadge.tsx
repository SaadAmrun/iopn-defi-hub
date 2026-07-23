"use client";

import { Wallet } from "lucide-react";

type BalanceBadgeProps = {
  label?: string;
  value: string | number;
  symbol?: string;
};

export default function BalanceBadge({
  label = "Balance",
  value,
  symbol = "",
}: BalanceBadgeProps) {
  return (
    <div
      className="
      inline-flex
      items-center
      gap-3
      rounded-2xl
      border
      border-slate-800
      bg-slate-900/80
      px-5
      py-3
      backdrop-blur-xl
      "
    >
      <div
        className="
        flex
        h-10
        w-10
        items-center
        justify-center
        rounded-xl
        bg-gradient-to-br
        from-indigo-600
        to-cyan-600
        "
      >
        <Wallet size={18} />
      </div>

      <div>

        <p className="text-xs text-slate-400">
          {label}
        </p>

        <p className="font-semibold">
          {value}{" "}
          <span className="text-indigo-400">
            {symbol}
          </span>
        </p>

      </div>

    </div>
  );
}