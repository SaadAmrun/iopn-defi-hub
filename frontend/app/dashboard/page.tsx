"use client";

import Layout from "@/components/layout/Layout";

import StatsGrid from "@/components/dashboard/StatsGrid";
import PortfolioCard from "@/components/dashboard/PortfolioCard";
import QuickActions from "@/components/dashboard/QuickActions";

export default function DashboardPage() {
  return (
    <Layout>
      <div className="space-y-8">

        <h1 className="text-4xl font-bold">
          Dashboard
        </h1>

        <StatsGrid />

        <PortfolioCard />

        <QuickActions />

      </div>
    </Layout>
  );
}