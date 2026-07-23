"use client";

import {
  Contract,
  parseUnits,
  formatUnits,
  MaxUint256,
} from "ethers";

import { ERC20_ABI } from "@/abi/erc20";
import { ROUTER_ABI } from "@/abi/router";
import { CONTRACTS } from "@/constants/contracts";

const FACTORY_ABI = [
  "function getPair(address,address) view returns(address)",
];

const PAIR_ABI = [
  "function getReserves() view returns(uint112,uint112,uint32)",
  "function totalSupply() view returns(uint256)",
  "function balanceOf(address) view returns(uint256)",
  "function symbol() view returns(string)",
  "function approve(address,uint256) returns(bool)",
];

async function getPairContract(
  providerOrSigner: any,
  tokenA: string,
  tokenB: string
) {
  const factory = new Contract(
    CONTRACTS.FACTORY,
    FACTORY_ABI,
    providerOrSigner
  );

  const pairAddress = await factory.getPair(
    tokenA,
    tokenB
  );

  if (
    pairAddress ===
    "0x0000000000000000000000000000000000000000"
  ) {
    throw new Error("Pair not found");
  }

  return new Contract(
    pairAddress,
    PAIR_ABI,
    providerOrSigner
  );
}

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

  const token0 = new Contract(
    tokenA,
    ERC20_ABI,
    signer
  );

  const token1 = new Contract(
    tokenB,
    ERC20_ABI,
    signer
  );

  await (
    await token0.approve(
      CONTRACTS.ROUTER,
      MaxUint256
    )
  ).wait();

  await (
    await token1.approve(
      CONTRACTS.ROUTER,
      MaxUint256
    )
  ).wait();

  const deadline =
    Math.floor(Date.now() / 1000) + 1200;

  const tx =
    await router.addLiquidity(
      tokenA,
      tokenB,
      parseUnits(amountA, 18),
      parseUnits(amountB, 18),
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
  const pair = await getPairContract(
    signer,
    tokenA,
    tokenB
  );

  await (
    await pair.approve(
      CONTRACTS.ROUTER,
      MaxUint256
    )
  ).wait();

  const router = new Contract(
    CONTRACTS.ROUTER,
    ROUTER_ABI,
    signer
  );

  const deadline =
    Math.floor(Date.now() / 1000) + 1200;

  const tx =
    await router.removeLiquidity(
      tokenA,
      tokenB,
      parseUnits(liquidity, 18),
      0,
      0,
      await signer.getAddress(),
      deadline
    );

  await tx.wait();

  return tx.hash;
}

export async function getPoolInfo(
  provider: any,
  tokenA: string,
  tokenB: string
) {
  const pair = await getPairContract(
    provider,
    tokenA,
    tokenB
  );

  const [reserve, totalSupply, symbol] =
    await Promise.all([
      pair.getReserves(),
      pair.totalSupply(),
      pair.symbol(),
    ]);

  return {
    reserve0: formatUnits(reserve[0], 18),
    reserve1: formatUnits(reserve[1], 18),
    totalSupply: formatUnits(totalSupply, 18),
    symbol,
  };
}

export async function getUserLPBalance(
  provider: any,
  wallet: string,
  tokenA: string,
  tokenB: string
) {
  const pair = await getPairContract(
    provider,
    tokenA,
    tokenB
  );

  const balance =
    await pair.balanceOf(wallet);

  return formatUnits(balance, 18);
}