"use client";

import { useEffect, useState } from "react";
import { Contract, formatUnits } from "ethers";

import Layout from "@/components/layout/Layout";

import TokenSelector from "@/components/swap/TokenSelector";
import TokenAmountInput from "@/components/staking/TokenAmountInput";

import { TOKENS } from "@/constants/tokens";
import { ERC20_ABI } from "@/abi/erc20";

import { useWalletContext } from "@/context/WalletContext";

import {
  addLiquidity,
  removeLiquidity,
  getPoolInfo,
  getUserLPBalance,
} from "@/hooks/useLiquidity";

const tokenList = [
  TOKENS.TOKENA,
  TOKENS.TOKENB,
];

export default function LiquidityPage() {
  const { signer, provider, address } = useWalletContext();

  const [tokenA, setTokenA] = useState(TOKENS.TOKENA.address);
  const [tokenB, setTokenB] = useState(TOKENS.TOKENB.address);

  const [amountA, setAmountA] = useState("");
  const [amountB, setAmountB] = useState("");
  const [lpAmount, setLpAmount] = useState("");

  const [balanceA, setBalanceA] = useState("0");
  const [balanceB, setBalanceB] = useState("0");

  const [pool, setPool] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function loadPool() {
    if (!provider) return;

    try {
      const info = await getPoolInfo(provider, tokenA, tokenB);

      if (address) {
        const userLP = await getUserLPBalance(
          provider,
          address,
          tokenA,
          tokenB
        );

        setPool({
          ...info,
          userLP,
        });
      } else {
        setPool(info);
      }
    } catch (err) {
      console.error(err);
      setPool(null);
    }
  }

  async function loadBalances() {
    if (!provider || !address) return;

    try {
      const contractA = new Contract(tokenA, ERC20_ABI, provider);
      const contractB = new Contract(tokenB, ERC20_ABI, provider);

      const balA = await contractA.balanceOf(address);
      const balB = await contractB.balanceOf(address);

      setBalanceA(formatUnits(balA, 18));
      setBalanceB(formatUnits(balB, 18));
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    loadPool();
    loadBalances();
  }, [provider, address, tokenA, tokenB]);

  async function handleAdd() {
    if (!signer) {
      alert("Connect wallet first");
      return;
    }

    if (!amountA || !amountB || Number(amountA) <= 0 || Number(amountB) <= 0) {
      alert("Enter token amounts");
      return;
    }

    if (tokenA === tokenB) {
      alert("Please select different tokens.");
      return;
    }

    try {
      setLoading(true);

      const tx = await addLiquidity(
        signer,
        tokenA,
        tokenB,
        amountA,
        amountB
      );

      alert("✅ Liquidity Added\n\nTransaction:\n" + tx);

      setAmountA("");
      setAmountB("");

      await loadPool();
      await loadBalances();
    } catch (err: any) {
      console.error(err);

      alert(
        err.reason ||
          err.shortMessage ||
          err.message ||
          "Transaction Failed"
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleRemove() {
    if (!signer) {
      alert("Connect wallet first");
      return;
    }

    if (!lpAmount || Number(lpAmount) <= 0) {
      alert("Enter LP Amount");
      return;
    }

    try {
      setLoading(true);

      const tx = await removeLiquidity(
        signer,
        tokenA,
        tokenB,
        lpAmount
      );

      alert("✅ Liquidity Removed\n\nTransaction:\n" + tx);

      setLpAmount("");

      await loadPool();
      await loadBalances();
    } catch (err: any) {
      console.error(err);

      alert(
        err.reason ||
          err.shortMessage ||
          err.message ||
          "Transaction Failed"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Layout>
      <div className="space-y-8">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8 backdrop-blur-xl">
          <h2 className="mb-6 text-2xl font-bold">Add Liquidity</h2>

          <div className="space-y-6">
            <TokenSelector
              value={tokenA}
              tokens={tokenList}
              onChange={setTokenA}
            />

            <TokenAmountInput
              title="Token A Amount"
              value={amountA}
              onChange={setAmountA}
              balance={balanceA}
              tokenSymbol={
                tokenList.find((t) => t.address === tokenA)?.symbol ?? ""
              }
              onMax={() => setAmountA(balanceA)}
            />

            <TokenSelector
              value={tokenB}
              tokens={tokenList}
              onChange={setTokenB}
            />

            <TokenAmountInput
              title="Token B Amount"
              value={amountB}
              onChange={setAmountB}
              balance={balanceB}
              tokenSymbol={
                tokenList.find((t) => t.address === tokenB)?.symbol ?? ""
              }
              onMax={() => setAmountB(balanceB)}
            />

            <button
              onClick={handleAdd}
              disabled={loading}
              className="w-full rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 py-4 text-lg font-bold text-white transition hover:scale-[1.02] hover:shadow-xl hover:shadow-indigo-700/40 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Adding Liquidity..." : "Add Liquidity"}
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8 backdrop-blur-xl">
          <h2 className="mb-6 text-2xl font-bold">Remove Liquidity</h2>

          <TokenAmountInput
            title="LP Amount"
            value={lpAmount}
            onChange={setLpAmount}
            balance={pool?.userLP ?? "0"}
            tokenSymbol="LP"
            onMax={() => setLpAmount(pool?.userLP ?? "0")}
          />

          <button
            onClick={handleRemove}
            disabled={loading}
            className="mt-6 w-full rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 py-4 text-lg font-bold text-white transition hover:scale-[1.02] hover:shadow-xl hover:shadow-red-700/40 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Removing Liquidity..." : "Remove Liquidity"}
          </button>
        </div>

        {pool && (
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8 backdrop-blur-xl">
            <h2 className="mb-8 text-2xl font-bold">Pool Information</h2>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-2xl bg-slate-800/50 p-6">
                <p className="text-sm text-slate-400">Reserve A</p>
                <p className="mt-2 text-2xl font-bold">{pool.reserve0}</p>
              </div>

              <div className="rounded-2xl bg-slate-800/50 p-6">
                <p className="text-sm text-slate-400">Reserve B</p>
                <p className="mt-2 text-2xl font-bold">{pool.reserve1}</p>
              </div>

              <div className="rounded-2xl bg-slate-800/50 p-6">
                <p className="text-sm text-slate-400">Total LP Supply</p>
                <p className="mt-2 text-2xl font-bold">{pool.totalSupply}</p>
              </div>

              <div className="rounded-2xl bg-slate-800/50 p-6">
                <p className="text-sm text-slate-400">Your LP</p>
                <p className="mt-2 text-2xl font-bold text-indigo-400">{pool.userLP}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}