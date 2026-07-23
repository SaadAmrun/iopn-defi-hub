"use client";

import { useMemo } from "react";

import { useBalances } from "@/hooks/useBalances";
import usePortfolio from "@/hooks/usePortfolio";

export default function useAnalytics() {
  const {
    native,
    opnt,
    usdt,
    bnb,
  } = useBalances();

  const {
    prices,
    total,
  } = usePortfolio();

  return useMemo(() => {

    const tvl =
      total * 8.5;

    const liquidity =
      Number(opnt || 0) * prices.opnt +
      Number(usdt || 0) * prices.usdt;

    const volume24h =
      liquidity * 0.18;

    const fees24h =
      volume24h * 0.003;

    return {

      tvl,

      liquidity,

      volume24h,

      fees24h,

      walletValue: total,

    };

  }, [
    native,
    opnt,
    usdt,
    bnb,
    prices,
    total,
  ]);
}