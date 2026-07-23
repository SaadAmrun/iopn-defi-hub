"use client";

import Layout from "@/components/layout/Layout";
import TransactionCard from "@/components/history/TransactionCard";
import useHistory from "@/hooks/useHistory";

export default function HistoryPage() {
  const {
    loading,
    transactions,
  } = useHistory();

  return (
    <Layout>

      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          Transaction History
        </h1>

        {loading && (
          <p>Loading...</p>
        )}

        {!loading &&
          transactions.length === 0 && (
            <p className="text-slate-400">
              No transaction found.
            </p>
          )}

        <div className="space-y-5">

          {transactions.map((tx) => (
            <TransactionCard
              key={tx.hash}
              tx={tx}
            />
          ))}

        </div>

      </div>

    </Layout>
  );
}