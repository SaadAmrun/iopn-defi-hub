export const STAKING_ABI = [

  "function stake(uint256 amount)",

  "function unstake(uint256 amount)",

  "function claimRewards()",

  "function pendingRewards(address) view returns(uint256)",

  "function stakedBalance(address) view returns(uint256)",

  "function rewardRate() view returns(uint256)",

  "function totalStaked() view returns(uint256)"

];