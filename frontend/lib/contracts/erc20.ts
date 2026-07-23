import { Contract } from "ethers";

import { ERC20_ABI } from "@/abi/erc20";

export function getERC20Contract(
  token: string,
  providerOrSigner: any
) {
  return new Contract(
    token,
    ERC20_ABI,
    providerOrSigner
  );
}

export async function balanceOf(
  token: string,
  wallet: string,
  provider: any
) {
  const contract = getERC20Contract(
    token,
    provider
  );

  return contract.balanceOf(wallet);
}

export async function allowance(
  token: string,
  owner: string,
  spender: string,
  provider: any
) {
  const contract = getERC20Contract(
    token,
    provider
  );

  return contract.allowance(
    owner,
    spender
  );
}

export async function approve(
  token: string,
  spender: string,
  amount: bigint,
  signer: any
) {
  const contract = getERC20Contract(
    token,
    signer
  );

  const tx = await contract.approve(
    spender,
    amount
  );

  await tx.wait();

  return tx.hash;
}