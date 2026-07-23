"use client";

type Token = {
  symbol: string;
  address: string;
};

type TokenSelectorProps = {
  value: string;
  tokens: Token[];
  onChange: (value: string) => void;
  label?: string;
};

export default function TokenSelector({
  value,
  tokens,
  onChange,
  label = "Select Token",
}: TokenSelectorProps) {
  return (
    <div className="space-y-3">

      <label className="text-sm text-slate-400">
        {label}
      </label>

      <div
        className="
        rounded-3xl
        border
        border-slate-700
        bg-slate-900/80
        transition-all
        duration-300
        focus-within:border-indigo-500
        "
      >

        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="
          w-full
          cursor-pointer
          rounded-3xl
          bg-transparent
          px-5
          py-4
          text-lg
          font-semibold
          text-white
          outline-none
          "
        >
          {tokens.map((token) => (
            <option
              key={token.address}
              value={token.address}
              className="bg-slate-900"
            >
              {token.symbol}
            </option>
          ))}
        </select>

      </div>

    </div>
  );
}