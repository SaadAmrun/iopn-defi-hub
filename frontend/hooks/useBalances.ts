"use client";

import { useCallback, useEffect, useState } from "react";
import { Contract, formatUnits } from "ethers";

import { ERC20_ABI } from "@/abi/erc20";
import { TOKENS } from "@/constants/tokens";
import { useWalletContext } from "@/context/WalletContext";

export function useBalances() {
  const { provider, address } = useWalletContext();

  const [loading, setLoading] = useState(false);

  const [native, setNative] = useState("0.0000");
  const [opnt, setOpnt] = useState("0.0000");
  const [usdt, setUsdt] = useState("0.0000");
  const [bnb, setBnb] = useState("0.0000");

  const refresh = useCallback(async () => {
    if (!provider || !address) return;

    try {
      setLoading(true);

      const nativeBalance = await provider.getBalance(address);

      setNative(Number(formatUnits(nativeBalance, 18)).toFixed(4));

      const opntContract = new Contract(
        TOKENS.OPNT.address,
        ERC20_ABI,
        provider
      );

      const usdtContract = new Contract(
        TOKENS.tUSDT.address,
        ERC20_ABI,
        provider
      );

      const bnbContract = new Contract(
        TOKENS.tBNB.address,
        ERC20_ABI,
        provider
      );

      const [
        opntBalance,
        usdtBalance,
        bnbBalance,
        opntDecimals,
        usdtDecimals,
        bnbDecimals,
      ] = await Promise.all([
        opntContract.balanceOf(address),
        usdtContract.balanceOf(address),
        bnbContract.balanceOf(address),

        opntContract.decimals(),
        usdtContract.decimals(),
        bnbContract.decimals(),
      ]);

      setOpnt(
        Number(formatUnits(opntBalance, opntDecimals)).toFixed(4)
      );

      setUsdt(
        Number(formatUnits(usdtBalance, usdtDecimals)).toFixed(4)
      );

      setBnb(
        Number(formatUnits(bnbBalance, bnbDecimals)).toFixed(4)
      );
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [provider, address]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return {
    loading,
    native,
    opnt,
    usdt,
    bnb,
    refresh,
  };
}