"use client";

import { useEffect, useState } from "react";
import { BrowserProvider } from "ethers";
import { useWalletContext } from "@/context/WalletContext";

export type TxItem = {
  hash: string;
  from: string;
  to: string;
  value: string;
  blockNumber: number;
};

export default function useHistory() {
  const { provider, address } = useWalletContext();

  const [transactions, setTransactions] = useState<TxItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!provider || !address) return;

    loadHistory();
  }, [provider, address]);

  async function loadHistory() {
    try {
      setLoading(true);

      const browser = provider as BrowserProvider;

      const history: TxItem[] = [];

      const latest = await browser.getBlockNumber();

      for (let i = latest; i > latest - 100 && i >= 0; i--) {

        const block = await browser.getBlock(i);

        if (!block) continue;

        for (const hash of block.transactions) {

          const tx = await browser.getTransaction(hash);

          if (!tx) continue;

          if (
            tx.from?.toLowerCase() === address?.toLowerCase() ||
            tx.to?.toLowerCase() === address?.toLowerCase()
          ) {

            history.push({
              hash: tx.hash,
              from: tx.from,
              to: tx.to ?? "",
              value: tx.value.toString(),
              blockNumber: tx.blockNumber ?? 0,
            });

          }
        }
      }

      setTransactions(history);

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return {
    loading,
    transactions,
    reload: loadHistory,
  };
}