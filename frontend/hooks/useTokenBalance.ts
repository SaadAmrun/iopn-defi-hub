"use client";

import { useEffect, useState } from "react";
import { Contract, formatUnits } from "ethers";

import { ERC20_ABI } from "@/abi/erc20";
import { CONTRACTS } from "@/constants/contracts";
import { useWalletContext } from "@/context/WalletContext";

export default function useTokenBalance() {
  const { provider, address } = useWalletContext();

  const [balance, setBalance] = useState("0");
  const [loading, setLoading] = useState(false);

  async function load() {
    if (!provider || !address) return;

    try {
      setLoading(true);

      const token = new Contract(
        CONTRACTS.OPNT,
        ERC20_ABI,
        provider
      );

      const value = await token.balanceOf(address);

      setBalance(formatUnits(value, 18));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [provider, address]);

  return {
    balance,
    loading,
    reload: load,
  };
}