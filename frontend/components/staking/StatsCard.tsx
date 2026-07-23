"use client";

import { ReactNode } from "react";

type StatsCardProps = {
  title: string;
  value: string | number;
  symbol?: string;
  icon: ReactNode;
  color?: "indigo" | "green" | "yellow" | "red" | "blue" | "purple";
};

const colorClasses = {
  indigo: {
    bg: "bg-indigo-500/15",
    text: "text-indigo-400",
    border: "border-indigo-500/20",
  },
  green: {
    bg: "bg-emerald-500/15",
    text: "text-emerald-400",
    border: "border-emerald-500/20",
  },
  yellow: {
    bg: "bg-amber-500/15",
    text: "text-amber-400",
    border: "border-amber-500/20",
  },
  red: {
    bg: "bg-rose-500/15",
    text: "text-rose-400",
    border: "border-rose-500/20",
  },
  blue: {
    bg: "bg-sky-500/15",
    text: "text-sky-400",
    border: "border-sky-500/20",
  },
  purple: {
    bg: "bg-violet-500/15",
    text: "text-violet-400",
    border: "border-violet-500/20",
  },
};

export default function StatsCard({
  title,
  value,
  symbol,
  icon,
  color = "indigo",
}: StatsCardProps) {
  const theme = colorClasses[color];

  return (
    <div
      className={`
        rounded-2xl
        border
        ${theme.border}
        bg-slate-900/80
        backdrop-blur-md
        p-5
        transition-all
        duration-300
        hover:border-indigo-500/40
        hover:-translate-y-1
        hover:shadow-xl
        hover:shadow-indigo-900/20
      `}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">
            {title}
          </p>

          <div className="mt-3 flex items-end gap-2">
            <h2 className="text-3xl font-bold text-white">
              {value}
            </h2>

            {symbol && (
              <span className="pb-1 text-sm font-medium text-slate-400">
                {symbol}
              </span>
            )}
          </div>
        </div>

        <div
          className={`
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-2xl
            ${theme.bg}
            ${theme.text}
          `}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}