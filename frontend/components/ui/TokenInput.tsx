"use client";

type TokenInputProps = {
  title?: string;
  value: string;
  onChange: (value: string) => void;

  balance?: string;

  tokenSymbol: string;

  onMax?: () => void;

  disabled?: boolean;
};

export default function TokenInput({
  title = "Amount",
  value,
  onChange,
  balance = "0",
  tokenSymbol,
  onMax,
  disabled = false,
}: TokenInputProps) {
  return (
    <div className="space-y-3">

      <div className="flex items-center justify-between">

        <span className="text-sm text-slate-400">
          {title}
        </span>

        <span className="text-sm text-slate-400">
          Balance

          <span className="ml-1 font-semibold text-indigo-400">
            {balance} {tokenSymbol}
          </span>

        </span>

      </div>

      <div
        className="
        rounded-3xl
        border
        border-slate-700
        bg-slate-900/80
        p-5
        transition-all
        duration-300
        focus-within:border-indigo-500
        "
      >

        <div className="flex items-center justify-between gap-4">

          <input
            type="number"
            value={value}
            disabled={disabled}
            placeholder="0.0"
            onChange={(e) => onChange(e.target.value)}
            className="
            w-full
            bg-transparent
            text-5xl
            font-bold
            outline-none
            placeholder:text-slate-600
            disabled:opacity-50
            "
          />

          <div className="flex items-center gap-3">

            <div
              className="
              rounded-2xl
              border
              border-slate-700
              bg-slate-800
              px-5
              py-3
              font-semibold
              "
            >
              {tokenSymbol}
            </div>

            {onMax && (

              <button
                type="button"
                onClick={onMax}
                className="
                rounded-2xl
                bg-indigo-600
                px-5
                py-3
                font-semibold
                transition
                hover:bg-indigo-500
                "
              >
                MAX
              </button>

            )}

          </div>

        </div>

      </div>

    </div>
  );
}