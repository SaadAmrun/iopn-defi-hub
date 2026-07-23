"use client";

import { useEffect, useState } from "react";

import {
  Contract,
  parseUnits,
  formatUnits,
} from "ethers";

import { ROUTER_ABI } from "@/abi/router";
import { CONTRACTS } from "@/constants/contracts";
import { TOKENS } from "@/constants/tokens";

export default function usePrices(
  provider: any
) {
  const [prices, setPrices] = useState({
    opnt: 0,
    usdt: 0,
  });

  useEffect(() => {
    if (!provider) return;

    async function loadPrices() {
      try {
        const router = new Contract(
          CONTRACTS.ROUTER,
          ROUTER_ABI,
          provider
        );

        const oneToken = parseUnits("1", 18);

        const amounts =
          await router.getAmountsOut(
            oneToken,
            [
              TOKENS.OPNT.address,
              TOKENS.tUSDT.address,
            ]
          );

        const opntPrice = Number(
          formatUnits(amounts[1], 18)
        );

        setPrices({
          opnt: opntPrice,
          usdt: 1,
        });

      } catch (err) {
        console.error(
          "Failed to load prices:",
          err
        );
      }
    }

    loadPrices();

    const timer = setInterval(
      loadPrices,
      10000
    );

    return () =>
      clearInterval(timer);

  }, [provider]);

  return prices;
}