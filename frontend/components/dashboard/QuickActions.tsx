"use client";

import Link from "next/link";

export default function QuickActions() {

  return (

    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

      <h2 className="text-xl font-bold mb-6">
        Quick Actions
      </h2>

      <div className="grid grid-cols-3 gap-4">

        <Link
          href="/swap"
          className="rounded-xl bg-indigo-600 hover:bg-indigo-500 text-center py-4 font-bold"
        >
          Swap
        </Link>

        <Link
          href="/liquidity"
          className="rounded-xl bg-emerald-600 hover:bg-emerald-500 text-center py-4 font-bold"
        >
          Liquidity
        </Link>

        <Link
          href="/chart"
          className="rounded-xl bg-orange-600 hover:bg-orange-500 text-center py-4 font-bold"
        >
          Charts
        </Link>

      </div>

    </div>

  );
}