"use client";

import {
  stakeTokens,
  unstakeTokens,
  claimRewards,
  pendingRewards,
  stakedBalance,
  rewardRate,
  totalStaked,
} from "@/lib/contracts/staking";

export async function stake(
  signer: any,
  amount: string
) {
  return stakeTokens(
    signer,
    amount
  );
}

export async function unstake(
  signer: any,
  amount: string
) {
  return unstakeTokens(
    signer,
    amount
  );
}

export async function claimReward(
  signer: any
) {
  return claimRewards(
    signer
  );
}

export async function getPendingReward(
  provider: any,
  wallet: string
) {
  return pendingRewards(
    provider,
    wallet
  );
}

export async function getUserStake(
  provider: any,
  wallet: string
) {
  return stakedBalance(
    provider,
    wallet
  );
}

export async function getAPR(
  provider: any
) {
  return rewardRate(
    provider
  );
}

export async function getTotalStaked(
  provider: any
) {
  return totalStaked(
    provider
  );
}