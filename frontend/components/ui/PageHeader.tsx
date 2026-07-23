"use client";

import { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  action?: ReactNode;
};

export default function PageHeader({
  title,
  subtitle,
  icon,
  action,
}: PageHeaderProps) {
  return (
    <div
      className="
      flex
      flex-col
      gap-6
      rounded-3xl
      border
      border-slate-800
      bg-slate-900/70
      p-8
      backdrop-blur-xl
      md:flex-row
      md:items-center
      md:justify-between
      "
    >
      <div className="flex items-center gap-5">

        {icon && (
          <div
            className="
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-3xl
            bg-gradient-to-br
            from-indigo-600
            to-cyan-600
            text-white
            shadow-xl
            "
          >
            {icon}
          </div>
        )}

        <div>

          <h1
            className="
            text-4xl
            font-bold
            tracking-tight
            "
          >
            {title}
          </h1>

          {subtitle && (
            <p
              className="
              mt-2
              text-slate-400
              "
            >
              {subtitle}
            </p>
          )}

        </div>

      </div>

      {action && (
        <div>
          {action}
        </div>
      )}

    </div>
  );
}