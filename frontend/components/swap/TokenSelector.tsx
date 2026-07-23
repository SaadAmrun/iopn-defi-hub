"use client";

type Token = {
  symbol: string;
  address: string;
};

type Props = {
  value: string;
  tokens: Token[];
  onChange: (value: string) => void;
};

export default function TokenSelector({
  value,
  tokens,
  onChange,
}: Props) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl bg-slate-800 border border-slate-700 p-3 text-white"
    >
      {tokens.map((token) => (
        <option
          key={token.address}
          value={token.address}
        >
          {token.symbol}
        </option>
      ))}
    </select>
  );
}
