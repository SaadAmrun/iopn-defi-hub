"use client";

type Props = {
  disabled?: boolean;
  loading?: boolean;
  onClick: () => void;
};

export default function SwapButton({
  disabled,
  loading,
  onClick,
}: Props) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 p-4 font-bold transition"
    >
      {loading ? "Swapping..." : "Swap"}
    </button>
  );
}
