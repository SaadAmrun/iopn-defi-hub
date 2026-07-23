"use client";

import { useMemo } from "react";

import { useWalletContext } from "@/context/WalletContext";
import { useBalances } from "@/hooks/useBalances";
import usePrices from "@/hooks/usePrices";

export default function usePortfolio() {
  const { provider } = useWalletContext();

  const {
    native,
    opnt,
    usdt,
    bnb,
  } = useBalances();

  const prices = usePrices(provider);

  return useMemo(() => {

    const nativePrice = 1;

    const nativeValue =
      Number(native || 0) * nativePrice;

    const opntValue =
      Number(opnt || 0) * prices.opnt;

    const usdtValue =
      Number(usdt || 0) * prices.usdt;

    const bnbValue =
      Number(bnb || 0) * prices.usdt;

    const total =
      nativeValue +
      opntValue +
      usdtValue +
      bnbValue;

    return {

      prices,

      nativeValue,

      opntValue,

      usdtValue,

      bnbValue,

      total,

    };

  }, [
    native,
    opnt,
    usdt,
    bnb,
    prices,
  ]);
}