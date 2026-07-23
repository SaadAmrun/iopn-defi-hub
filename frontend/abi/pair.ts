export const PAIR_ABI = [

  "function token0() view returns(address)",

  "function token1() view returns(address)",

  "function getReserves() view returns(uint112 reserve0,uint112 reserve1,uint32 blockTimestampLast)",

  "function totalSupply() view returns(uint256)",

  "function balanceOf(address owner) view returns(uint256)",

  "function approve(address spender,uint256 amount) returns(bool)",

  "function allowance(address owner,address spender) view returns(uint256)",

  "function transfer(address to,uint256 amount) returns(bool)",

  "function transferFrom(address from,address to,uint256 amount) returns(bool)",

  "function decimals() view returns(uint8)",

  "function symbol() view returns(string)",

  "function name() view returns(string)"

];