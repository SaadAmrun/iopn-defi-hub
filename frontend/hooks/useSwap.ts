"use client";

import {
  Contract,
  parseUnits,
  formatUnits,
} from "ethers";

import { ROUTER_ABI } from "@/abi/router";
import { CONTRACTS } from "@/constants/contracts";

export async function swapTokens(
  signer: any,
  tokenIn: string,
  tokenOut: string,
  amount: string
) {
  const router = new Contract(
    CONTRACTS.ROUTER,
    ROUTER_ABI,
    signer
  );

  const deadline =
    Math.floor(Date.now() / 1000) + 60 * 20;

  const tx = await router.swapExactTokensForTokens(
    parseUnits(amount, 18),
    0,
    [tokenIn, tokenOut],
    await signer.getAddress(),
    deadline
  );

  await tx.wait();

  return tx.hash;
}

export async function getQuote(
  provider: any,
  tokenIn: string,
  tokenOut: string,
  amount: string
) {
  if (!amount || Number(amount) <= 0) {
    return "0";
  }

  const router = new Contract(
    CONTRACTS.ROUTER,
    ROUTER_ABI,
    provider
  );

  const amounts = await router.getAmountsOut(
    parseUnits(amount, 18),
    [tokenIn, tokenOut]
  );

  return Number(
    formatUnits(amounts[1], 18)
  ).toFixed(6);
}