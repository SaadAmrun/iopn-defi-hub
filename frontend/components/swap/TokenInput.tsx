"use client";

type Props = {
  value: string;
  onChange: (value: string) => void;

  token?: string;
  balance?: string;
  onMax?: () => void;
};

export default function TokenInput({
  value,
  onChange,
  token = "OPNT",
  balance = "0.00",
  onMax,
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-800 p-4">

      <div className="flex items-center justify-between mb-2">

        <div className="text-sm text-slate-400">
          Amount
        </div>

        <div className="text-sm text-slate-400">
          Balance: {balance}
        </div>

      </div>

      <div className="flex items-center gap-3">

        <input
          type="number"
          placeholder="0.0"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 bg-transparent text-3xl font-semibold outline-none"
        />

        <button
          type="button"
          onClick={onMax}
          className="rounded-lg bg-cyan-600 px-3 py-1 text-sm font-semibold hover:bg-cyan-500"
        >
          MAX
        </button>

        <div className="rounded-xl bg-slate-700 px-4 py-2 font-semibold">
          {token}
        </div>

      </div>

    </div>
  );
}