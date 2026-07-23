import { Contract, formatUnits, parseUnits } from "ethers";

import { STAKING_ABI } from "@/abi/staking";
import { CONTRACTS } from "@/constants/contracts";

export function getStakingContract(
  providerOrSigner: any
) {
  return new Contract(
    CONTRACTS.STAKING,
    STAKING_ABI,
    providerOrSigner
  );
}

export async function stakeTokens(
  signer: any,
  amount: string
) {
  const contract = getStakingContract(signer);

  const tx = await contract.stake(
    parseUnits(amount, 18)
  );

  await tx.wait();

  return tx.hash;
}

export async function unstakeTokens(
  signer: any,
  amount: string
) {
  const contract = getStakingContract(signer);

  const tx = await contract.unstake(
    parseUnits(amount, 18)
  );

  await tx.wait();

  return tx.hash;
}

export async function claimRewards(
  signer: any
) {
  const contract = getStakingContract(signer);

  const tx = await contract.claimRewards();

  await tx.wait();

  return tx.hash;
}

export async function pendingRewards(
  provider: any,
  wallet: string
) {
  const contract = getStakingContract(provider);

  const value = await contract.pendingRewards(wallet);

  return formatUnits(value, 18);
}

export async function stakedBalance(
  provider: any,
  wallet: string
) {
  const contract = getStakingContract(provider);

  const value = await contract.stakedBalance(wallet);

  return formatUnits(value, 18);
}

export async function rewardRate(
  provider: any
) {
  const contract = getStakingContract(provider);

  const value = await contract.rewardRate();

  return formatUnits(value, 18);
}

export async function totalStaked(
  provider: any
) {
  const contract = getStakingContract(provider);

  const value = await contract.totalStaked();

  return formatUnits(value, 18);
}