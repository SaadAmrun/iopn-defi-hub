import { BrowserProvider } from "ethers";

export async function getProvider() {
  if (!(window as any).ethereum) {
    throw new Error("MetaMask not found");
  }

  return new BrowserProvider((window as any).ethereum);
}

export async function connectWallet() {
  const provider = await getProvider();

  const accounts = await provider.send(
    "eth_requestAccounts",
    []
  );

  return accounts[0];
}

export async function getSigner() {
  const provider = await getProvider();

  return provider.getSigner();
}