"use client";

import { ReactNode } from "react";

type StatCardProps = {
  title: string;
  value: string | number;
  symbol?: string;
  icon?: ReactNode;
  subtitle?: string;
};

export default function StatCard({
  title,
  value,
  symbol,
  icon,
  subtitle,
}: StatCardProps) {
  return (
    <div
      className="
      rounded-3xl
      border
      border-slate-800
      bg-slate-900/80
      backdrop-blur-xl
      p-6
      transition-all
      duration-300
      hover:border-indigo-500/40
      hover:-translate-y-1
      hover:shadow-xl
      hover:shadow-indigo-900/20
      "
    >
      <div className="flex items-start justify-between">

        <div>

          <p
            className="
            text-sm
            text-slate-400
            "
          >
            {title}
          </p>

          <h2
            className="
            mt-3
            text-3xl
            font-bold
            tracking-tight
            "
          >
            {value}

            {symbol && (
              <span
                className="
                ml-2
                text-lg
                text-indigo-400
                "
              >
                {symbol}
              </span>
            )}

          </h2>

          {subtitle && (

            <p
              className="
              mt-2
              text-xs
              text-slate-500
              "
            >
              {subtitle}
            </p>

          )}

        </div>

        {icon && (

          <div
            className="
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-2xl
            bg-gradient-to-br
            from-indigo-600
            to-cyan-600
            text-white
            shadow-lg
            "
          >
            {icon}
          </div>

        )}

      </div>
    </div>
  );
}