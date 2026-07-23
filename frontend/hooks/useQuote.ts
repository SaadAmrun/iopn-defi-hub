"use client";

import { Contract, formatUnits, parseUnits } from "ethers";

import { ROUTER_ABI } from "@/abi/router";
import { CONTRACTS } from "@/constants/contracts";

export async function getQuote(
  provider: any,
  tokenIn: string,
  tokenOut: string,
  amount: string
) {
  if (!provider) return "0";

  if (!amount || Number(amount) <= 0) return "0";

  const router = new Contract(
    CONTRACTS.ROUTER,
    ROUTER_ABI,
    provider
  );

  const amounts = await router.getAmountsOut(
    parseUnits(amount, 18),
    [tokenIn, tokenOut]
  );

  return formatUnits(
    amounts[1],
    18
  );
}