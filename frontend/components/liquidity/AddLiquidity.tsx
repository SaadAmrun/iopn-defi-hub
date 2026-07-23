"use client";

import { useState } from "react";

import { TOKENS } from "@/constants/tokens";
import { CONTRACTS } from "@/constants/contracts";

import { approveToken } from "@/hooks/useApprove";
import { addLiquidity } from "@/hooks/useLiquidity";

import { useWalletContext } from "@/context/WalletContext";

const tokenList = [
  TOKENS.OPNT,
  TOKENS.tUSDT,
  TOKENS.tBNB,
];

export default function AddLiquidity() {
  const { signer } = useWalletContext();

  const [tokenA, setTokenA] = useState(TOKENS.OPNT.address);
  const [tokenB, setTokenB] = useState(TOKENS.tUSDT.address);

  const [amountA, setAmountA] = useState("");
  const [amountB, setAmountB] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleAddLiquidity() {
    if (!signer) {
      alert("Connect wallet first");
      return;
    }

    if (
      !amountA ||
      !amountB ||
      Number(amountA) <= 0 ||
      Number(amountB) <= 0
    ) {
      alert("Enter token amounts");
      return;
    }

    if (tokenA === tokenB) {
      alert("Select different tokens");
      return;
    }

    try {
      setLoading(true);

      await approveToken(
        signer,
        tokenA,
        CONTRACTS.ROUTER,
        amountA
      );

      await approveToken(
        signer,
        tokenB,
        CONTRACTS.ROUTER,
        amountB
      );

      const hash = await addLiquidity(
        signer,
        tokenA,
        tokenB,
        amountA,
        amountB
      );

      setAmountA("");
      setAmountB("");

      alert(
        "Liquidity Added!\n\nTransaction:\n" +
          hash
      );
    } catch (err: any) {
      console.error(err);

      alert(
        err.reason ||
          err.shortMessage ||
          err.message ||
          "Failed"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">

      <h2 className="text-2xl font-bold mb-6">
        Add Liquidity
      </h2>

      <div className="space-y-4">

        <select
          className="w-full rounded-xl bg-slate-800 border border-slate-700 p-3"
          value={tokenA}
          onChange={(e) => setTokenA(e.target.value)}
        >
          {tokenList.map((token) => (
            <option
              key={token.address}
              value={token.address}
            >
              {token.symbol}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Amount Token A"
          value={amountA}
          onChange={(e) =>
            setAmountA(e.target.value)
          }
          className="w-full rounded-xl bg-slate-800 border border-slate-700 p-4"
        />

        <select
          className="w-full rounded-xl bg-slate-800 border border-slate-700 p-3"
          value={tokenB}
          onChange={(e) => setTokenB(e.target.value)}
        >
          {tokenList.map((token) => (
            <option
              key={token.address}
              value={token.address}
            >
              {token.symbol}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Amount Token B"
          value={amountB}
          onChange={(e) =>
            setAmountB(e.target.value)
          }
          className="w-full rounded-xl bg-slate-800 border border-slate-700 p-4"
        />

        <button
          onClick={handleAddLiquidity}
          disabled={loading}
          className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-500 p-4 font-bold disabled:bg-slate-700"
        >
          {loading
            ? "Adding Liquidity..."
            : "Add Liquidity"}
        </button>

      </div>

    </div>
  );
}