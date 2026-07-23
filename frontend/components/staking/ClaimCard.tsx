"use client";

import { Gift } from "lucide-react";

type ClaimCardProps = {
  pendingReward: string;
  loading?: boolean;
  onClaim: () => Promise<void>;
};

export default function ClaimCard({
  pendingReward,
  loading = false,
  onClaim,
}: ClaimCardProps) {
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
      <div className="flex items-center gap-4">

        <div
          className="
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-2xl
            bg-emerald-500/20
            text-emerald-400
          "
        >
          <Gift size={28} />
        </div>

        <div>

          <h2 className="text-2xl font-bold text-white">
            Claim Rewards
          </h2>

          <p className="text-slate-400">
            Collect all rewards earned from staking.
          </p>

        </div>

      </div>

      <div
        className="
          mt-8
          rounded-2xl
          border
          border-slate-800
          bg-slate-950
          p-6
        "
      >
        <p className="text-sm text-slate-400">
          Pending Reward
        </p>

        <h1 className="mt-2 text-4xl font-bold text-white">
          {pendingReward}
          <span className="ml-2 text-xl text-emerald-400">
            RWD
          </span>
        </h1>
      </div>

      <button
        onClick={onClaim}
        disabled={loading}
        className="
          mt-8
          w-full
          rounded-2xl
          bg-gradient-to-r
          from-emerald-600
          to-green-600
          py-4
          text-lg
          font-bold
          text-white
          transition
          hover:scale-[1.02]
          hover:shadow-lg
          hover:shadow-emerald-600/40
          disabled:cursor-not-allowed
          disabled:opacity-40
        "
      >
        {loading ? "Claiming..." : "Claim Rewards"}
      </button>
    </div>
  );
}