"use client";

import TokenCard from "./TokenCard";

import { useBalances } from "@/hooks/useBalances";
import usePortfolio from "@/hooks/usePortfolio";

export default function StatsGrid() {

  const {

    native,

    opnt,

    usdt,

    bnb,

  } = useBalances();

  const {

    prices,

  } = usePortfolio();

  return (

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

      <TokenCard
        title="IOPN"
        balance={native}
        subtitle="$1.00"
      />

      <TokenCard
        title="OPNT"
        balance={opnt}
        subtitle={`$${prices.opnt.toFixed(4)}`}
      />

      <TokenCard
        title="tUSDT"
        balance={usdt}
        subtitle={`$${prices.usdt.toFixed(2)}`}
      />

      <TokenCard
        title="tBNB"
        balance={bnb}
        subtitle={`$${prices.usdt.toFixed(2)}`}
      />

    </div>

  );
}