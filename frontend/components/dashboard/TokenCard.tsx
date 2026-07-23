"use client";

type Props = {
  title: string;
  balance: string;
  subtitle?: string;
};

export default function TokenCard({
  title,
  balance,
  subtitle,
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 hover:border-cyan-500 transition">

      <p className="text-slate-400 text-sm">
        {title}
      </p>

      <h2 className="mt-3 text-3xl font-bold">
        {balance}
      </h2>

      {subtitle && (
        <p className="mt-2 text-sm text-cyan-400">
          {subtitle}
        </p>
      )}

    </div>
  );
}