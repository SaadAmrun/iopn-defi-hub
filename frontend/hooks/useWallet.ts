"use client";

import { useState } from "react";
import { connectWallet } from "@/lib/wallet";

export function useWallet() {
  const [address, setAddress] = useState("");

  async function connect() {
    try {
      const account = await connectWallet();
      setAddress(account);
    } catch (error) {
      console.error(error);
    }
  }

  return {
    address,
    connect,
  };
}