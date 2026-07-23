"use client";

import usePortfolio from "@/hooks/usePortfolio";

export default function PortfolioCard() {
  const {
    total,
    nativeValue,
    opntValue,
    usdtValue,
    bnbValue,
  } = usePortfolio();

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">

      <h2 className="text-xl font-bold">
        Portfolio Overview
      </h2>

      <p className="mt-2 text-slate-400">
        Estimated wallet value
      </p>

      <h1 className="mt-6 text-5xl font-bold text-cyan-400">
        ${total.toFixed(2)}
      </h1>

      <div className="mt-8 space-y-3">

        <div className="flex justify-between">
          <span className="text-slate-400">
            Native
          </span>

          <span>
            ${nativeValue.toFixed(2)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-slate-400">
            OPNT
          </span>

          <span>
            ${opntValue.toFixed(2)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-slate-400">
            tUSDT
          </span>

          <span>
            ${usdtValue.toFixed(2)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-slate-400">
            tBNB
          </span>

          <span>
            ${bnbValue.toFixed(2)}
          </span>
        </div>

      </div>

    </div>
  );
}