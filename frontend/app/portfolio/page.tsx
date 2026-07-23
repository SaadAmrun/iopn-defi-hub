"use client";

import Layout from "@/components/layout/Layout";
import usePortfolio from "@/hooks/usePortfolio";

export default function PortfolioPage() {
  const {
    total,
    nativeValue,
    opntValue,
    usdtValue,
    bnbValue,
  } = usePortfolio();

  return (
    <Layout>
      <div className="max-w-6xl mx-auto space-y-8">

        <h1 className="text-4xl font-bold">
          Portfolio
        </h1>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">

          <p className="text-slate-400">
            Total Portfolio Value
          </p>

          <h2 className="mt-3 text-5xl font-bold text-cyan-400">
            ${total.toFixed(2)}
          </h2>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-slate-400 text-sm">
              Native IOPN Value
            </p>

            <h3 className="mt-3 text-3xl font-bold">
              ${nativeValue.toFixed(2)}
            </h3>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-slate-400 text-sm">
              OPNT Value
            </p>

            <h3 className="mt-3 text-3xl font-bold">
              ${opntValue.toFixed(2)}
            </h3>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-slate-400 text-sm">
              tUSDT Value
            </p>

            <h3 className="mt-3 text-3xl font-bold">
              ${usdtValue.toFixed(2)}
            </h3>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-slate-400 text-sm">
              tBNB Value
            </p>

            <h3 className="mt-3 text-3xl font-bold">
              ${bnbValue.toFixed(2)}
            </h3>
          </div>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <h2 className="text-2xl font-bold mb-4">
              Liquidity Position
            </h2>

            <div className="space-y-3">

              <div className="flex justify-between">
                <span>OPNT / tUSDT</span>
                <span>0 LP</span>
              </div>

              <div className="flex justify-between">
                <span>Pool Share</span>
                <span>0%</span>
              </div>

              <div className="flex justify-between">
                <span>Fees Earned</span>
                <span>$0.00</span>
              </div>

            </div>

          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <h2 className="text-2xl font-bold mb-4">
              Staking Position
            </h2>

            <div className="space-y-3">

              <div className="flex justify-between">
                <span>Staked</span>
                <span>0 OPNT</span>
              </div>

              <div className="flex justify-between">
                <span>Pending Rewards</span>
                <span>0 OPNT</span>
              </div>

              <div className="flex justify-between">
                <span>APR</span>
                <span>0%</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </Layout>
  );
}