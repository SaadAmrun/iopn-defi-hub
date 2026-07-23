"use client";

import { useEffect, useState } from "react";

import {
  getPoolInfo,
  getUserLPBalance,
} from "@/hooks/useLiquidity";

import { useWalletContext } from "@/context/WalletContext";
import { TOKENS } from "@/constants/tokens";

export default function PoolInfo() {
  const { provider, address } = useWalletContext();

  const tokenA = TOKENS.TOKENA.address;
  const tokenB = TOKENS.TOKENB.address;

  const [reserve0, setReserve0] = useState("0");
  const [reserve1, setReserve1] = useState("0");
  const [totalSupply, setTotalSupply] = useState("0");
  const [lpBalance, setLpBalance] = useState("0");
  const [symbol, setSymbol] = useState("LP");

  useEffect(() => {
    async function loadPool() {
      if (!provider) return;

      try {
        const info = await getPoolInfo(
          provider,
          tokenA,
          tokenB
        );

        setReserve0(Number(info.reserve0).toFixed(4));
        setReserve1(Number(info.reserve1).toFixed(4));
        setTotalSupply(Number(info.totalSupply).toFixed(4));
        setSymbol(info.symbol);

        if (address) {
          const balance =
            await getUserLPBalance(
              provider,
              address,
              tokenA,
              tokenB
            );

          setLpBalance(
            Number(balance).toFixed(4)
          );
        }
      } catch (err) {
        console.error(err);
      }
    }

    loadPool();
  }, [provider, address]);

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">
      <h2 className="text-2xl font-bold mb-6">
        Pool Information
      </h2>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span>Reserve Token A</span>
          <span>{reserve0}</span>
        </div>

        <div className="flex justify-between">
          <span>Reserve Token B</span>
          <span>{reserve1}</span>
        </div>

        <div className="flex justify-between">
          <span>Total LP Supply</span>
          <span>{totalSupply}</span>
        </div>

        <div className="flex justify-between">
          <span>Your LP Balance</span>
          <span>{lpBalance}</span>
        </div>

        <div className="flex justify-between">
          <span>LP Symbol</span>
          <span>{symbol}</span>
        </div>
      </div>
    </div>
  );
}