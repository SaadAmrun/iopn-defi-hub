"use client";

import { useEffect, useState } from "react";

import Layout from "@/components/layout/Layout";
import TokenSelector from "@/components/swap/TokenSelector";
import TokenInput from "@/components/swap/TokenInput";
import SwapButton from "@/components/swap/SwapButton";

import { TOKENS } from "@/constants/tokens";
import { CONTRACTS } from "@/constants/contracts";

import { approveToken } from "@/hooks/useApprove";
import { swapTokens, getQuote } from "@/hooks/useSwap";
import { useBalances } from "@/hooks/useBalances";
import { useWalletContext } from "@/context/WalletContext";


const tokenList = [
  TOKENS.OPNT,
  TOKENS.tUSDT,
  TOKENS.tBNB,
];

export default function SwapPage() {
  const { signer, provider } = useWalletContext();

  const {
    refresh,
    native,
    opnt,
    usdt,
    bnb,
  } = useBalances();

  const [tokenIn, setTokenIn] = useState(TOKENS.OPNT.address);
  const [tokenOut, setTokenOut] = useState(TOKENS.tUSDT.address);

  const [amount, setAmount] = useState("");
  const [quote, setQuote] = useState("0");

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadQuote() {
      if (!provider) return;

      if (!amount || Number(amount) <= 0) {
        setQuote("0");
        return;
      }

      try {
        const result = await getQuote(
          provider,
          tokenIn,
          tokenOut,
          amount
        );

        setQuote(result);
      } catch (err) {
        console.error(err);
        setQuote("0");
      }
    }

    loadQuote();
  }, [provider, tokenIn, tokenOut, amount]);

  async function handleSwap() {
    if (!signer) {
      alert("Connect wallet first");
      return;
    }

    if (!amount || Number(amount) <= 0) {
      alert("Enter amount");
      return;
    }

    try {
      setLoading(true);

      // Smart Approve
      await approveToken(
        signer,
        tokenIn,
        CONTRACTS.ROUTER,
        amount
      );

      // Swap
      const hash = await swapTokens(
        signer,
        tokenIn,
        tokenOut,
        amount
      );

      // Refresh wallet balances
      await refresh();

      // Refresh quote
      if (provider) {
        try {
          const result = await getQuote(
            provider,
            tokenIn,
            tokenOut,
            "1"
          );

          setQuote(result);
        } catch {
          setQuote("0");
        }
      }

      setAmount("");

      alert(
        "Swap Success!\n\nTransaction Hash:\n\n" + hash
      );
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

          <div className="mb-8 rounded-xl bg-slate-800 p-4">
            <h2 className="text-lg font-semibold mb-3">
              Wallet Balances
            </h2>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Native</span>
                <span>{native}</span>
              </div>

              <div className="flex justify-between">
                <span>OPNT</span>
                <span>{opnt}</span>
              </div>

              <div className="flex justify-between">
                <span>tUSDT</span>
                <span>{usdt}</span>
              </div>

              <div className="flex justify-between">
                <span>tBNB</span>
                <span>{bnb}</span>
              </div>
            </div>
          </div>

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

            <div className="rounded-xl bg-slate-800 p-4">
              <p className="text-slate-400 text-sm">
                Estimated Output
              </p>

              <p className="text-2xl font-bold mt-2">
                {quote}
              </p>
            </div>

            <SwapButton
              loading={loading}
              disabled={!signer}
              onClick={handleSwap}
            />

          </div>

        </div>
      </div>
    </Layout>
  );
}