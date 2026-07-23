"use client";

import { CheckCircle2, Copy, Wallet } from "lucide-react";

type WalletBadgeProps = {
  address?: string;
  network?: string;
};

function shortenAddress(address?: string) {
  if (!address) return "Wallet Not Connected";

  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export default function WalletBadge({
  address,
  network = "IOPN Testnet",
}: WalletBadgeProps) {
  async function copyAddress() {
    if (!address) return;

    await navigator.clipboard.writeText(address);

    alert("Wallet address copied!");
  }

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl p-6">

      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

        <div className="flex items-center gap-4">

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600/20 text-indigo-400">
            <Wallet size={30} />
          </div>

          <div>

            <div className="flex items-center gap-2">

              <CheckCircle2
                size={18}
                className="text-emerald-400"
              />

              <span className="font-semibold text-emerald-400">
                Wallet Connected
              </span>

            </div>

            <h2 className="mt-2 text-2xl font-bold text-white">
              {shortenAddress(address)}
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              {network}
            </p>

          </div>

        </div>

        <button
          onClick={copyAddress}
          disabled={!address}
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-5 py-3 text-white transition hover:border-indigo-500 hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Copy size={18} />
          Copy Address
        </button>

      </div>

    </div>
  );
}