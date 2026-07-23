"use client";

import Link from "next/link";

import {
  LayoutDashboard,
  BarChart3,
  ArrowLeftRight,
  Coins,
  Droplets,
  Wallet,
  History,
  Settings,
} from "lucide-react";

const menu = [
  {
    title: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },

  {
    title: "Analytics",
    href: "/analytics",
    icon: BarChart3,
  },

  {
    title: "Swap",
    href: "/swap",
    icon: ArrowLeftRight,
  },

  {
    title: "Stake",
    href: "/stake",
    icon: Coins,
  },

  {
    title: "Liquidity",
    href: "/liquidity",
    icon: Droplets,
  },

  {
    title: "Portfolio",
    href: "/portfolio",
    icon: Wallet,
  },

  {
    title: "History",
    href: "/history",
    icon: History,
  },

  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen border-r border-slate-800 bg-slate-950">

      <div className="border-b border-slate-800 p-6">

        <h1 className="text-2xl font-bold text-cyan-400">
          IOPN DeFi Hub
        </h1>

      </div>

      <nav className="space-y-2 p-4">

        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.title}
              href={item.href}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-300 transition hover:bg-slate-800 hover:text-cyan-400"
            >
              <Icon size={20} />

              <span>{item.title}</span>
            </Link>
          );
        })}

      </nav>

    </aside>
  );
}