"use client";

import { useState } from "react";

import TokenAmountInput from "./TokenAmountInput";

type UnstakeCardProps = {
  stakedBalance: string;
  loading?: boolean;
  onUnstake: (amount: string) => Promise<void>;
};

export default function UnstakeCard({
  stakedBalance,
  loading = false,
  onUnstake,
}: UnstakeCardProps) {
  const [amount, setAmount] = useState("");

  async function handleUnstake() {
    if (!amount) {
      alert("Enter amount");
      return;
    }

    await onUnstake(amount);

    setAmount("");
  }

  function handleMax() {
    setAmount(stakedBalance);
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
          Unstake OPNT
        </h2>

        <p className="text-slate-400">
          Withdraw your staked OPNT at any time.
        </p>

      </div>

      <div className="mt-8">

        <TokenAmountInput
          title="Amount"
          value={amount}
          onChange={setAmount}
          balance={stakedBalance}
          tokenSymbol="OPNT"
          onMax={handleMax}
        />

      </div>

      <button
        onClick={handleUnstake}
        disabled={loading}
        className="
          mt-8
          w-full
          rounded-2xl
          bg-gradient-to-r
          from-rose-600
          to-red-700
          py-4
          text-lg
          font-bold
          text-white
          transition
          hover:scale-[1.02]
          hover:shadow-lg
          hover:shadow-red-700/40
          disabled:opacity-40
          disabled:cursor-not-allowed
        "
      >
        {loading ? "Unstaking..." : "Unstake OPNT"}
      </button>
    </div>
  );
}