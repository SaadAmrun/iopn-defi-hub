"use client";

type Props = {
  title: string;
  value: string;
  color?: string;
};

export default function AnalyticsCard({
  title,
  value,
  color = "text-cyan-400",
}: Props) {
  return (

    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">

      <p className="text-slate-400">
        {title}
      </p>

      <h2
        className={`mt-4 text-4xl font-bold ${color}`}
      >
        {value}
      </h2>

    </div>

  );
}