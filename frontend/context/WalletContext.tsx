"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { BrowserProvider, JsonRpcSigner } from "ethers";

type WalletContextType = {
  address: string;
  provider: BrowserProvider | null;
  signer: JsonRpcSigner | null;
  connect: () => Promise<void>;
  disconnect: () => void;
};

const WalletContext = createContext<WalletContextType | null>(null);

export function WalletProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [address, setAddress] = useState("");
  const [provider, setProvider] = useState<BrowserProvider | null>(null);
  const [signer, setSigner] = useState<JsonRpcSigner | null>(null);

  async function connect() {
    if (!(window as any).ethereum) {
      alert("Please install MetaMask");
      return;
    }

    const provider = new BrowserProvider((window as any).ethereum);

    await provider.send("eth_requestAccounts", []);

    const signer = await provider.getSigner();

    setProvider(provider);
    setSigner(signer);
    setAddress(await signer.getAddress());
  }

  function disconnect() {
    setAddress("");
    setProvider(null);
    setSigner(null);
  }

  useEffect(() => {
    if (!(window as any).ethereum) return;

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        disconnect();
      } else {
        setAddress(accounts[0]);
      }
    };

    (window as any).ethereum.on(
      "accountsChanged",
      handleAccountsChanged
    );

    return () => {
      (window as any).ethereum.removeListener(
        "accountsChanged",
        handleAccountsChanged
      );
    };
  }, []);

  return (
    <WalletContext.Provider
      value={{
        address,
        provider,
        signer,
        connect,
        disconnect,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWalletContext() {
  const context = useContext(WalletContext);

  if (!context) {
    throw new Error("WalletProvider missing");
  }

  return context;
}