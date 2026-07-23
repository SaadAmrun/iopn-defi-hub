"use client";

import { useEffect, useState } from "react";
import {
  getAPR,
  getPendingReward,
  getTotalStaked,
  getUserStake,
} from "@/hooks/useStake";
import { useWalletContext } from "@/context/WalletContext";

export default function useStakeInfo() {
  const { provider, address } = useWalletContext();

  const [loading, setLoading] = useState(false);

  const [apr, setApr] = useState("0");
  const [pending, setPending] = useState("0");
  const [staked, setStaked] = useState("0");
  const [totalStaked, setTotal] = useState("0");

  async function load() {
    if (!provider) return;

    setLoading(true);

    try {
      setApr(await getAPR(provider));

      setTotal(await getTotalStaked(provider));

      if (address) {
        setPending(
          await getPendingReward(provider, address)
        );

        setStaked(
          await getUserStake(provider, address)
        );
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [provider, address]);

  return {
    loading,
    apr,
    pending,
    staked,
    totalStaked,
    reload: load,
  };
}