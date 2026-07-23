"use client";

import { useState } from "react";

import Layout from "@/components/layout/Layout";
import TokenSelector from "@/components/swap/TokenSelector";
import TokenInput from "@/components/swap/TokenInput";
import SwapButton from "@/components/swap/SwapButton";

import { TOKENS } from "@/constants/tokens";
import { CONTRACTS } from "@/constants/contracts";

import { approveToken } from "@/hooks/useApprove";
import { swapTokens } from "@/hooks/useSwap";
import { useWalletContext } from "@/context/WalletContext";

const tokenList = [
  TOKENS.TOKENA,
  TOKENS.TOKENB,
];

export default function HomePage() {
  const { signer } = useWalletContext();

  const [tokenIn, setTokenIn] = useState(TOKENS.TOKENA.address);
  const [tokenOut, setTokenOut] = useState(TOKENS.TOKENB.address);
  const [amount, setAmount] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleSwap() {
    if (!signer) {
      alert("Connect wallet first");
      return;
    }

    if (!amount || Number(amount) <= 0) {
      alert("Enter amount");
      return;
    }

    if (tokenIn === tokenOut) {
      alert("Choose different tokens");
      return;
    }

    try {
      setLoading(true);

      await approveToken(
        signer,
        tokenIn,
        CONTRACTS.ROUTER,
        amount
      );

      const hash = await swapTokens(
        signer,
        tokenIn,
        tokenOut,
        amount
      );

      alert("Swap Success!\n\nTx:\n" + hash);

      setAmount("");
    } catch (err: any) {
      console.error(err);

      alert(
        err.reason ||
          err.shortMessage ||
          err.message ||
          "Swap Failed"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Layout>
      <div className="max-w-lg mx-auto mt-12">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">

          <h1 className="text-3xl font-bold mb-8">
            Token Swap
          </h1>

          <div className="space-y-5">

            <div>
              <p className="mb-2 text-sm text-slate-400">
                From
              </p>

              <TokenSelector
                value={tokenIn}
                tokens={tokenList}
                onChange={setTokenIn}
              />
            </div>

            <TokenInput
              value={amount}
              onChange={setAmount}
            />

            <div>
              <p className="mb-2 text-sm text-slate-400">
                To
              </p>

              <TokenSelector
                value={tokenOut}
                tokens={tokenList}
                onChange={setTokenOut}
              />
            </div>

            <SwapButton
              loading={loading}
              onClick={handleSwap}
            />

          </div>
        </div>
      </div>
    </Layout>
  );
}