import { parseAbi, type Address } from "viem";

/** tUSD8 on Aevum testnet: a USDC-style token (FiatTokenV2) with 6 decimals, EIP-2612 and EIP-3009. */
export const TUSD8_ADDRESS: Address = "0x456569838f1d43009A91ebA4263147Afd7233483";
export const TUSD8_DECIMALS = 6;

/** EIP-712 domain of tUSD8. MockUSD8 (local) uses the same name and version. */
export function tusd8Domain(chainId: number, verifyingContract: Address) {
  return { name: "tUSD8", version: "2", chainId, verifyingContract } as const;
}

export const erc20Abi = parseAbi([
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function balanceOf(address) view returns (uint256)",
  "function allowance(address owner, address spender) view returns (uint256)",
  "function approve(address spender, uint256 amount) returns (bool)",
  "function transfer(address to, uint256 amount) returns (bool)",
  "event Transfer(address indexed from, address indexed to, uint256 value)",
]);

export const eip3009Abi = parseAbi([
  "function authorizationState(address authorizer, bytes32 nonce) view returns (bool)",
  "function transferWithAuthorization(address from, address to, uint256 value, uint256 validAfter, uint256 validBefore, bytes32 nonce, uint8 v, bytes32 r, bytes32 s)",
  "function receiveWithAuthorization(address from, address to, uint256 value, uint256 validAfter, uint256 validBefore, bytes32 nonce, uint8 v, bytes32 r, bytes32 s)",
]);

/** ABI of contracts/src/Checkout.sol. */
export const checkoutAbi = parseAbi([
  "function token() view returns (address)",
  "function merchant() view returns (address)",
  "function pay(bytes32 orderId, uint256 amount)",
  "function payWithAuthorization(bytes32 orderId, address from, uint256 amount, uint256 validAfter, uint256 validBefore, uint8 v, bytes32 r, bytes32 s)",
  "function authorizationNonce(bytes32 orderId) view returns (bytes32)",
  "function isPaid(bytes32 orderId) view returns (bool)",
  "function paymentOf(bytes32 orderId) view returns ((address payer, uint64 paidAt, uint256 amount))",
  "event Paid(bytes32 indexed orderId, address indexed payer, uint256 amount)",
  "error AlreadyPaid(bytes32 orderId)",
  "error ZeroAmount()",
  "error ZeroAddress()",
]);

/** ABI of contracts/src/VeriGrant.sol. */
export const verigrantAbi = parseAbi([
  "function createProgram(string description, uint256 goal, address manager) returns (bytes32 programId)",
  "function donate(bytes32 programId, uint256 amount)",
  "function closeProgram(bytes32 programId)",
  "function registerClaim(bytes32 programId, address beneficiary, string claimRefStr) returns (bytes32 claimId)",
  "function approveClaim(bytes32 claimId)",
  "function payClaim(bytes32 claimId)",
  "function approveDestination(address destination)",
  "function rejectDestination(address destination)",
  "function getProgram(bytes32 programId) view returns ((address creator, address manager, string description, uint256 goal, uint256 totalDonated, uint256 totalAllocated, uint256 totalPaid, bool closed, bool paused))",
  "function getClaim(bytes32 claimId) view returns ((bytes32 programId, address beneficiary, bytes32 claimRef, uint256 amount, bool approved, bool paid))",
  "function isProgramClosed(bytes32 programId) view returns (bool)",
  "function isClaimPaid(bytes32 claimId) view returns (bool)",
  "function programBalance(bytes32 programId) view returns (uint256)",
  "function claimAmount(bytes32 claimId) view returns (uint256)",
  "event ProgramCreated(bytes32 indexed programId, address indexed creator, address indexed manager, string description, uint256 goal)",
  "event DonationReceived(bytes32 indexed programId, address indexed donor, uint256 amount)",
  "event ClaimCreated(bytes32 indexed claimId, bytes32 indexed programId, address indexed beneficiary, bytes32 claimRef, uint256 amount)",
  "event ClaimApproved(bytes32 indexed claimId, address indexed approver)",
  "event ClaimPaid(bytes32 indexed claimId, address indexed beneficiary, uint256 amount)",
  "event ProgramClosed(bytes32 indexed programId, uint256 remainingBalance)",
  "event DestinationApproved(address indexed destination)",
  "event DestinationRejected(address indexed destination)",
  "error ProgramNotFound(bytes32 programId)",
  "error ProgramClosed(bytes32 programId)",
  "error ClaimNotFound(bytes32 claimId)",
  "error ClaimAlreadyPaid(bytes32 claimId)",
  "error InsufficientBalance(uint256 requested, uint256 available)",
  "error InsufficientProgramBalance(bytes32 programId, uint256 requested, uint256 available)",
  "error NotManager(address manager)",
  "error UnauthorizedDestination(address destination)",
  "error InvalidAmount(uint256 amount)",
  "error ZeroAddress()",
]);
