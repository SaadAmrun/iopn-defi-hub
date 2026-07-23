"use client";

import { useState } from "react";

import { TOKENS } from "@/constants/tokens";

import { removeLiquidity } from "@/hooks/useLiquidity";

import { useWalletContext } from "@/context/WalletContext";

const tokenList = [
  TOKENS.OPNT,
  TOKENS.tUSDT,
  TOKENS.tBNB,
];

export default function RemoveLiquidity() {

  const { signer } = useWalletContext();

  const [tokenA,setTokenA] = useState(TOKENS.OPNT.address);
  const [tokenB,setTokenB] = useState(TOKENS.tUSDT.address);

  const [amount,setAmount] = useState("");

  const [loading,setLoading] = useState(false);

  async function handleRemove(){

    if(!signer){
      alert("Connect wallet");
      return;
    }

    if(!amount || Number(amount)<=0){
      alert("Enter LP amount");
      return;
    }

    try{

      setLoading(true);

      const hash = await removeLiquidity(

        signer,

        tokenA,

        tokenB,

        amount

      );

      setAmount("");

      alert(
        "Liquidity Removed\n\n"+hash
      );

    }catch(err:any){

      console.error(err);

      alert(

        err.reason ||

        err.shortMessage ||

        err.message ||

        "Remove Failed"

      );

    }finally{

      setLoading(false);

    }

  }

  return(

    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">

      <h2 className="text-2xl font-bold mb-6">
        Remove Liquidity
      </h2>

      <div className="space-y-4">

        <select

          value={tokenA}

          onChange={(e)=>setTokenA(e.target.value)}

          className="w-full rounded-xl bg-slate-800 border border-slate-700 p-3"

        >

          {tokenList.map((t)=>(

            <option

              key={t.address}

              value={t.address}

            >

              {t.symbol}

            </option>

          ))}

        </select>

        <select

          value={tokenB}

          onChange={(e)=>setTokenB(e.target.value)}

          className="w-full rounded-xl bg-slate-800 border border-slate-700 p-3"

        >

          {tokenList.map((t)=>(

            <option

              key={t.address}

              value={t.address}

            >

              {t.symbol}

            </option>

          ))}

        </select>

        <input

          type="number"

          placeholder="LP Amount"

          value={amount}

          onChange={(e)=>setAmount(e.target.value)}

          className="w-full rounded-xl bg-slate-800 border border-slate-700 p-4"

        />

        <button

          onClick={handleRemove}

          disabled={loading}

          className="w-full rounded-xl bg-red-600 hover:bg-red-500 p-4 font-bold disabled:bg-slate-700"

        >

          {

            loading

            ?

            "Removing..."

            :

            "Remove Liquidity"

          }

        </button>

      </div>

    </div>

  );

}