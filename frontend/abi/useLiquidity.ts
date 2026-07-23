"use client";

import {
  Contract,
  parseUnits,
  formatUnits,
} from "ethers";

import { ROUTER_ABI } from "@/abi/router";
import { PAIR_ABI } from "@/abi/pair";
import { ERC20_ABI } from "@/abi/erc20";

import { CONTRACTS } from "@/constants/contracts";

export async function addLiquidity(
  signer: any,
  tokenA: string,
  tokenB: string,
  amountA: string,
  amountB: string
) {
  const router = new Contract(
    CONTRACTS.ROUTER,
    ROUTER_ABI,
    signer
  );

  const tokenAContract = new Contract(
    tokenA,
    ERC20_ABI,
    signer
  );

  const tokenBContract = new Contract(
    tokenB,
    ERC20_ABI,
    signer
  );

  const decimalsA = await tokenAContract.decimals();
  const decimalsB = await tokenBContract.decimals();

  const deadline =
    Math.floor(Date.now() / 1000) + 60 * 20;

  const tx = await router.addLiquidity(
    tokenA,
    tokenB,
    parseUnits(amountA, decimalsA),
    parseUnits(amountB, decimalsB),
    0,
    0,
    await signer.getAddress(),
    deadline
  );

  await tx.wait();

  return tx.hash;
}

export async function removeLiquidity(
  signer: any,
  tokenA: string,
  tokenB: string,
  liquidity: string
) {
  const router = new Contract(
    CONTRACTS.ROUTER,
    ROUTER_ABI,
    signer
  );

  const pair = new Contract(
    CONTRACTS.PAIR,
    PAIR_ABI,
    signer
  );

  const decimals = await pair.decimals();

  const deadline =
    Math.floor(Date.now() / 1000) + 60 * 20;

  const tx = await router.removeLiquidity(
    tokenA,
    tokenB,
    parseUnits(liquidity, decimals),
    0,
    0,
    await signer.getAddress(),
    deadline
  );

  await tx.wait();

  return tx.hash;
}

export async function getPoolInfo(
  provider: any
) {
  const pair = new Contract(
    CONTRACTS.PAIR,
    PAIR_ABI,
    provider
  );

  const [
    reserves,
    totalSupply,
    symbol,
  ] = await Promise.all([
    pair.getReserves(),
    pair.totalSupply(),
    pair.symbol(),
  ]);

  return {
    reserve0: formatUnits(reserves[0], 18),
    reserve1: formatUnits(reserves[1], 18),
    totalSupply: formatUnits(
      totalSupply,
      18
    ),
    symbol,
  };
}

export async function getUserLPBalance(
  provider: any,
  address: string
) {
  const pair = new Contract(
    CONTRACTS.PAIR,
    PAIR_ABI,
    provider
  );

  const balance =
    await pair.balanceOf(address);

  const decimals =
    await pair.decimals();

  return formatUnits(
    balance,
    decimals
  );
}

export async function getReserves(
  provider: any
) {
  const pair = new Contract(
    CONTRACTS.PAIR,
    PAIR_ABI,
    provider
  );

  const reserves =
    await pair.getReserves();

  return {
    reserve0: formatUnits(
      reserves[0],
      18
    ),
    reserve1: formatUnits(
      reserves[1],
      18
    ),
  };
}

export async function getTotalSupply(
  provider: any
) {
  const pair = new Contract(
    CONTRACTS.PAIR,
    PAIR_ABI,
    provider
  );

  const totalSupply =
    await pair.totalSupply();

  const decimals =
    await pair.decimals();

  return formatUnits(
    totalSupply,
    decimals
  );
}