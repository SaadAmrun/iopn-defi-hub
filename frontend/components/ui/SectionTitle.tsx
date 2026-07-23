"use client";

import { ReactNode } from "react";

type SectionTitleProps = {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
};

export default function SectionTitle({
  title,
  subtitle,
  icon,
}: SectionTitleProps) {
  return (
    <div className="mb-6 flex items-center gap-4">

      {icon && (

        <div
          className="
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-2xl
          bg-gradient-to-br
          from-indigo-600
          to-cyan-600
          "
        >
          {icon}
        </div>

      )}

      <div>

        <h2
          className="
          text-2xl
          font-bold
          "
        >
          {title}
        </h2>

        {subtitle && (
          <p className="text-slate-400">
            {subtitle}
          </p>
        )}

      </div>

    </div>
  );
}