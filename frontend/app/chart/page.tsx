"use client";

import Layout from "@/components/layout/Layout";

import PriceChart from "@/components/chart/PriceChart";

const data = [

  {
    time: 1710000000 as any,
    open: 10,
    high: 13,
    low: 9,
    close: 12,
  },

  {
    time: 1710003600 as any,
    open: 12,
    high: 15,
    low: 11,
    close: 14,
  },

  {
    time: 1710007200 as any,
    open: 14,
    high: 18,
    low: 13,
    close: 17,
  },

  {
    time: 1710010800 as any,
    open: 17,
    high: 19,
    low: 16,
    close: 18,
  },

  {
    time: 1710014400 as any,
    open: 18,
    high: 20,
    low: 17,
    close: 19,
  },

];

export default function ChartPage() {

  return (

    <Layout>

      <h1 className="text-3xl font-bold mb-8">

        Price Chart

      </h1>

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

        <PriceChart data={data} />

      </div>

    </Layout>

  );

}