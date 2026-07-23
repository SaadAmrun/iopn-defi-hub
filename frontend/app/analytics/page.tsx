"use client";

import Layout from "@/components/layout/Layout";

import AnalyticsCard from "@/components/analytics/AnalyticsCard";

import useAnalytics from "@/hooks/useAnalytics";

export default function AnalyticsPage() {

  const {

    tvl,

    liquidity,

    volume24h,

    fees24h,

    walletValue,

  } = useAnalytics();

  return (

    <Layout>

      <div className="space-y-8">

        <h1 className="text-4xl font-bold">

          Analytics

        </h1>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          <AnalyticsCard
            title="Wallet Value"
            value={`$${walletValue.toFixed(2)}`}
          />

          <AnalyticsCard
            title="TVL"
            value={`$${tvl.toFixed(2)}`}
          />

          <AnalyticsCard
            title="Liquidity"
            value={`$${liquidity.toFixed(2)}`}
          />

          <AnalyticsCard
            title="24H Volume"
            value={`$${volume24h.toFixed(2)}`}
          />

          <AnalyticsCard
            title="24H Fees"
            value={`$${fees24h.toFixed(2)}`}
          />

        </div>

      </div>

    </Layout>

  );

}