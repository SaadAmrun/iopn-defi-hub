"use client";

import { Button } from "@/components/ui/button";
import { useWalletContext } from "@/context/WalletContext";

export default function Navbar() {
  const { address, connect } = useWalletContext();

  return (
    <header className="h-20 border-b border-slate-800 bg-slate-950 flex items-center justify-between px-8">
      <h2 className="text-xl font-semibold">
        Dashboard
      </h2>

      {address ? (
        <Button variant="outline">
          {address.slice(0, 6)}...
          {address.slice(-4)}
        </Button>
      ) : (
        <Button onClick={connect}>
          Connect Wallet
        </Button>
      )}
    </header>
  );
}