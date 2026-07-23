"use client";

import { useCallback, useEffect, useState } from "react";
import { BrowserProvider, Contract, formatUnits } from "ethers";

import {
    Wallet,
    Coins,
    Gift,
    TrendingUp,
    Database,
} from "lucide-react";

import Layout from "@/components/layout/Layout";

import {
    GlassCard,
    PageHeader,
    StatCard,
    TokenInput,
    LoadingButton,
    BalanceBadge,
    SectionTitle,
} from "@/components/ui";

import { CONTRACTS } from "@/constants/contracts";
import { ERC20_ABI } from "@/abi/erc20";

import {
    stake,
    unstake,
    claimReward,
    getAPR,
    getPendingReward,
    getTotalStaked,
    getUserStake,
} from "@/hooks/useStake";

import { approveToken } from "@/hooks/useApprove";

import { useWalletContext } from "@/context/WalletContext";

export default function StakePage() {

    const { signer } = useWalletContext();

    const [walletAddress, setWalletAddress] =
        useState("");

    const [walletBalance, setWalletBalance] =
        useState("0");

    const [stakedBalance, setStakedBalance] =
        useState("0");

    const [pendingReward, setPendingReward] =
        useState("0");

    const [apr, setApr] =

        useState("0");

    const [totalStaked, setTotalStaked] =
        useState("0");

    const [stakeAmount, setStakeAmount] =
        useState("");

    const [unstakeAmount, setUnstakeAmount] =
        useState("");

    const [loadingStake, setLoadingStake] =
        useState(false);

    const [loadingUnstake, setLoadingUnstake] =
        useState(false);

    const [loadingClaim, setLoadingClaim] =
        useState(false);
        
        const refreshData = useCallback(async () => {

    if (!signer) return;

    try {

        const address =
            await signer.getAddress();

        setWalletAddress(address);

        const provider =
            signer.provider as BrowserProvider;

        const token =
            new Contract(
                CONTRACTS.OPNT,
                ERC20_ABI,
                provider
            );

        const balance =
            await token.balanceOf(address);

        setWalletBalance(
            formatUnits(balance,18)
        );

        setStakedBalance(
            await getUserStake(
                provider,
                address
            )
        );

        setPendingReward(
            await getPendingReward(
                provider,
                address
            )
        );

        setApr(
            await getAPR(provider)
        );

        setTotalStaked(
            await getTotalStaked(
                provider
            )
        );

    } catch(err){

        console.log(err);

    }

},[signer]);

useEffect(()=>{

    refreshData();

},[refreshData]);async function handleStake() {

    if (!signer) {
        alert("Connect wallet first");
        return;
    }

    if (!stakeAmount || Number(stakeAmount) <= 0) {
        alert("Enter amount");
        return;
    }

    try {

        setLoadingStake(true);

        await approveToken(
            signer,
            CONTRACTS.OPNT,
            CONTRACTS.STAKING,
            stakeAmount
        );

        await stake(
            signer,
            stakeAmount
        );

        setStakeAmount("");

        await refreshData();

        alert("Stake Success");

    } catch (err: any) {

        console.error(err);

        alert(
            err.reason ||
            err.shortMessage ||
            err.message
        );

    } finally {

        setLoadingStake(false);

    }

}

async function handleUnstake() {

    if (!signer) {
        alert("Connect wallet first");
        return;
    }

    if (!unstakeAmount || Number(unstakeAmount) <= 0) {
        alert("Enter amount");
        return;
    }

    try {

        setLoadingUnstake(true);

        await unstake(
            signer,
            unstakeAmount
        );

        setUnstakeAmount("");

        await refreshData();

        alert("Unstake Success");

    } catch (err: any) {

        console.error(err);

        alert(
            err.reason ||
            err.shortMessage ||
            err.message
        );

    } finally {

        setLoadingUnstake(false);

    }

}

async function handleClaim() {

    if (!signer) {
        alert("Connect wallet first");
        return;
    }

    try {

        setLoadingClaim(true);

        await claimReward(
            signer
        );

        await refreshData();

        alert("Reward Claimed");

    } catch (err: any) {

        console.error(err);

        alert(
            err.reason ||
            err.shortMessage ||
            err.message
        );

    } finally {

        setLoadingClaim(false);

    }

}

return (

    <Layout>

<div className="mx-auto max-w-7xl space-y-8">

<PageHeader
title="Stake OPNT"
subtitle="Stake your OPNT tokens and earn rewards on IOPN."
icon={<Coins size={30} />}
/>

<BalanceBadge
label="Wallet Address"
value={
walletAddress
? walletAddress.slice(0,6)+"..."+walletAddress.slice(-4)
: "-"
}
/>

<div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">

<StatCard
title="Wallet"
value={walletBalance}
symbol="OPNT"
icon={<Wallet size={22}/>}
/>

<StatCard
title="Staked"
value={stakedBalance}
symbol="OPNT"
icon={<Coins size={22}/>}
/>

<StatCard
title="Rewards"
value={pendingReward}
symbol="RWD"
icon={<Gift size={22}/>}
/>

<StatCard
title="APR"
value={apr}
symbol="%"
icon={<TrendingUp size={22}/>}
/>

<StatCard
title="TVL"
value={totalStaked}
symbol="OPNT"
icon={<Database size={22}/>}
/>

</div>

<div className="grid gap-8 xl:grid-cols-2">
    
    <GlassCard>

    <SectionTitle
        title="Stake OPNT"
        subtitle="Deposit OPNT and start earning rewards."
        icon={<Coins size={22} />}
    />

    <TokenInput
        title="Stake Amount"
        value={stakeAmount}
        onChange={setStakeAmount}
        balance={walletBalance}
        tokenSymbol="OPNT"
        onMax={() => setStakeAmount(walletBalance)}
    />

    <div className="mt-8">

        <LoadingButton
            loading={loadingStake}
            onClick={handleStake}
        >
            Stake OPNT
        </LoadingButton>

    </div>

    </GlassCard>

    <GlassCard>

    <SectionTitle
        title="Unstake OPNT"
        subtitle="Withdraw your staked OPNT anytime."
        icon={<Database size={22} />}
    />

    <TokenInput
        title="Unstake Amount"
        value={unstakeAmount}
        onChange={setUnstakeAmount}
        balance={stakedBalance}
        tokenSymbol="OPNT"
        onMax={() => setUnstakeAmount(stakedBalance)}
    />

    <div className="mt-8">

        <LoadingButton
            loading={loadingUnstake}
            onClick={handleUnstake}
        >
            Unstake OPNT
        </LoadingButton>

    </div>

    </GlassCard>

</div>
    <GlassCard>

    <SectionTitle
        title="Claim Rewards"
        subtitle="Claim all rewards earned from staking."
        icon={<Gift size={22} />}
    />

    <div className="space-y-6">

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <div className="flex items-center justify-between">

                <div>

                    <p className="text-sm text-slate-400">
                        Pending Rewards
                    </p>

                    <h2 className="mt-2 text-4xl font-bold">
                        {pendingReward}

                        <span className="ml-2 text-xl text-indigo-400">
                            RWD
                        </span>

                    </h2>

                </div>

                <Gift
                    size={42}
                    className="text-indigo-400"
                />

            </div>

        </div>

        <LoadingButton
            loading={loadingClaim}
            onClick={handleClaim}
        >
            Claim Rewards
        </LoadingButton>

    </div>

</GlassCard>

<footer
    className="
    rounded-3xl
    border
    border-slate-800
    bg-slate-900/60
    p-6
    backdrop-blur-xl
    "
>

    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

        <div>

            <h3 className="text-lg font-bold">
                IOPN DeFi Hub
            </h3>

            <p className="mt-1 text-slate-400">
                Stake OPNT securely and earn rewards on the IOPN Network.
            </p>

        </div>

        <div className="flex gap-8">

            <div>

                <p className="text-xs text-slate-500">
                    Network
                </p>

                <p className="font-semibold">
                    IOPN Testnet
                </p>

            </div>

            <div>

                <p className="text-xs text-slate-500">
                    Status
                </p>

                <p className="font-semibold text-emerald-400">
                    Online
                </p>

            </div>

            <div>

                <p className="text-xs text-slate-500">
                    Staking
                </p>

                <p className="font-semibold text-indigo-400">
                    Active
                </p>

            </div>

        </div>

    </div>

</footer>

</div>

</Layout>

);

}