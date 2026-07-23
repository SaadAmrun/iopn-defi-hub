"use client";

type Props = {
  title?: string;
  value: string;
  onChange: (value: string) => void;
  balance: string;
  tokenSymbol?: string;
  onMax?: () => void;
};

export default function TokenAmountInput({
  title = "Amount",
  value,
  onChange,
  balance,
  tokenSymbol = "OPNT",
  onMax,
}: Props) {
  return (
    <div className="space-y-3">

      <div className="flex items-center justify-between text-sm">

        <span className="text-slate-400">
          {title}
        </span>

        <span className="text-slate-400">
          Balance
          <span className="ml-1 font-semibold text-indigo-400">
            {balance} {tokenSymbol}
          </span>
        </span>

      </div>

      <div className="rounded-2xl border border-slate-700 bg-slate-900 p-5">

        <div className="flex items-center justify-between">

          <input
            type="number"
            placeholder="0.0"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="
              w-full
              bg-transparent
              text-5xl
              font-bold
              outline-none
              placeholder:text-slate-600
            "
          />

          <div className="ml-6 flex items-center gap-3">

            <button
              type="button"
              className="
                rounded-xl
                border
                border-slate-700
                bg-slate-800
                px-5
                py-3
                font-semibold
              "
            >
              {tokenSymbol}
            </button>

            <button
              type="button"
              onClick={onMax}
              className="
                rounded-xl
                bg-indigo-600
                px-5
                py-3
                font-semibold
                hover:bg-indigo-500
              "
            >
              MAX
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}