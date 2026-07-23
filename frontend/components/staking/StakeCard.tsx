"use client";

import { useState } from "react";

import TokenAmountInput from "./TokenAmountInput";

type StakeCardProps = {
  balance: string;
  loading?: boolean;

  onStake: (amount: string) => Promise<void>;
};

export default function StakeCard({
  balance,
  loading = false,
  onStake,
}: StakeCardProps) {
  const [amount, setAmount] = useState("");

  async function handleStake() {
    if (!amount) {
      alert("Enter amount");
      return;
    }

    await onStake(amount);

    setAmount("");
  }

  function handleMax() {
    setAmount(balance);
  }

  return (
    <div
      className="
      rounded-3xl
      border
      border-slate-800
      bg-slate-900/80
      backdrop-blur-xl
      p-8
      shadow-xl
    "
    >
      <div className="space-y-2">

        <h2 className="text-2xl font-bold text-white">
          Stake OPNT
        </h2>

        <p className="text-slate-400">
          Stake your OPNT tokens and earn rewards.
        </p>

      </div>

      <div className="mt-8">

        <TokenAmountInput
          title="Amount"
          value={amount}
          onChange={setAmount}
          balance={balance}
          tokenSymbol="OPNT"
          onMax={handleMax}
        />

      </div>

      <button
        onClick={handleStake}
        disabled={loading}
        className="
          mt-8
          w-full
          rounded-2xl
          bg-gradient-to-r
          from-indigo-600
          to-purple-600
          py-4
          text-lg
          font-bold
          text-white
          transition
          hover:scale-[1.02]
          hover:shadow-lg
          hover:shadow-indigo-700/40
          disabled:opacity-40
          disabled:cursor-not-allowed
        "
      >
        {loading ? "Staking..." : "Stake OPNT"}
      </button>
    </div>
  );
}