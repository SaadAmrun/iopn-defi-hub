"use client";

import { TxItem } from "@/hooks/useHistory";

type Props = {
  tx: TxItem;
};

export default function TransactionCard({ tx }: Props) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">

      <p className="text-sm text-slate-400">
        Block #{tx.blockNumber}
      </p>

      <p className="mt-2 break-all text-cyan-400">
        {tx.hash}
      </p>

      <div className="mt-4 flex justify-between">

        <span>From</span>

        <span className="text-slate-300">
          {tx.from.slice(0, 8)}...
        </span>

      </div>

      <div className="mt-2 flex justify-between">

        <span>To</span>

        <span className="text-slate-300">
          {tx.to.slice(0, 8)}...
        </span>

      </div>

    </div>
  );
}