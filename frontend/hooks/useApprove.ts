"use client";

import {
  Contract,
  MaxUint256,
  parseUnits,
} from "ethers";

import { ERC20_ABI } from "@/abi/erc20";

export async function approveToken(
  signer: any,
  tokenAddress: string,
  spender: string,
  amount: string
) {
  const token = new Contract(
    tokenAddress,
    ERC20_ABI,
    signer
  );

  const owner = await signer.getAddress();

  const allowance = await token.allowance(
    owner,
    spender
  );

  const requiredAmount = parseUnits(
    amount,
    18
  );

  if (allowance >= requiredAmount) {
    console.log("Allowance already sufficient.");
    return null;
  }

  console.log("Approving token...");

  const tx = await token.approve(
    spender,
    MaxUint256
  );

  await tx.wait();

  console.log("Approve success:", tx.hash);

  return tx.hash;
}