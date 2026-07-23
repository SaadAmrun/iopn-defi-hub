"use client";

import Layout from "@/components/layout/Layout";

export default function SettingsPage() {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold mb-8">
          Settings
        </h1>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 space-y-6">

          <div>
            <h2 className="text-lg font-semibold">
              Network
            </h2>

            <p className="text-slate-400 mt-2">
              IOPN Testnet
            </p>
          </div>

          <div className="border-t border-slate-800 pt-6">
            <h2 className="text-lg font-semibold">
              Wallet
            </h2>

            <p className="text-slate-400 mt-2">
              Connect your wallet from the top navigation.
            </p>
          </div>

          <div className="border-t border-slate-800 pt-6">
            <h2 className="text-lg font-semibold">
              Version
            </h2>

            <p className="text-slate-400 mt-2">
              IOPN DeFi Hub v1.0.0
            </p>
          </div>

        </div>

      </div>
    </Layout>
  );
}