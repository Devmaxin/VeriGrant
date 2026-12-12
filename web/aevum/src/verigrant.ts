// SPDX-License-Identifier: MIT
import { type Address, type Hash, type Hex, parseAbi, encodeFunctionData, keccak256, encodePacked } from "viem";
import { verigrantAbi, TUSD8_ADDRESS, TUSD8_DECIMALS, tusd8Domain } from "./contracts";
import { authorizationWindow, checkoutTypedData, receiveWithAuthorizationTypes, type CheckoutAuthorization } from "./eip3009";

/** Type-safe program struct matching the contract */
export interface Program {
  creator: Address;
  manager: Address;
  description: string;
  goal: bigint;
  totalDonated: bigint;
  totalAllocated: bigint;
  totalPaid: bigint;
  closed: boolean;
  paused: boolean;
}

/** Type-safe claim struct matching the contract */
export interface Claim {
  programId: Hash;
  beneficiary: Address;
  claimRef: Hex;
  amount: bigint;
  approved: boolean;
  paid: boolean;
}

/** Generate a unique program ID (matches contract logic) */
export function generateProgramId(creator: Address, goal: bigint): Hash {
  return keccak256(encodePacked(["address", "uint256", "uint256"], [creator, BigInt(Date.now()), goal]));
}

/** Generate a unique claim ID from program ID and claim reference string */
export function generateClaimId(programId: Hash, claimRefStr: string): Hash {
  const claimRef = keccak256(encodePacked(["string"], [claimRefStr]));
  return keccak256(encodePacked(["bytes32", "bytes32"], [programId, claimRef]));
}

/** Create a donation calldata for the VeriGrant contract */
export function createDonationCalldata(programId: Hash, amount: bigint): Hex {
  return encodeFunctionData({
    abi: verigrantAbi,
    functionName: "donate",
    args: [programId, amount],
  });
}

/** Create a registerClaim calldata */
export function createRegisterClaimCalldata(programId: Hash, beneficiary: Address, claimRefStr: string): Hex {
  return encodeFunctionData({
    abi: verigrantAbi,
    functionName: "registerClaim",
    args: [programId, beneficiary, claimRefStr],
  });
}

/** Create an approveClaim calldata */
export function createApproveClaimCalldata(claimId: Hash): Hex {
  return encodeFunctionData({
    abi: verigrantAbi,
    functionName: "approveClaim",
    args: [claimId],
  });
}

/** Create a payClaim calldata */
export function createPayClaimCalldata(claimId: Hash): Hex {
  return encodeFunctionData({
    abi: verigrantAbi,
    functionName: "payClaim",
    args: [claimId],
  });
}

/** Create approveDestination calldata */
export function createApproveDestinationCalldata(destination: Address): Hex {
  return encodeFunctionData({
    abi: verigrantAbi,
    functionName: "approveDestination",
    args: [destination],
  });
}

/** Format tUSD8 amount from wei (6 decimals) to human readable */
export function formatTUSD8(amount: bigint): string {
  return (Number(amount) / 10 ** TUSD8_DECIMALS).toFixed(2);
}

/** Parse tUSD8 amount from human readable to wei (6 decimals) */
export function parseTUSD8(amount: string): bigint {
  const [whole, decimal = ""] = amount.split(".");
  const paddedDecimal = (decimal + "000000").slice(0, TUSD8_DECIMALS);
  return BigInt(whole + paddedDecimal);
}

/** Create typed data for gasless payment authorization (EIP-3009) */
export function createGaslessPaymentTypedData(
  chainId: number,
  token: Address,
  from: Address,
  to: Address,
  value: bigint,
  validAfter: bigint,
  validBefore: bigint,
  nonce: Hex
): CheckoutAuthorization {
  return {
    from,
    to,
    value,
    validAfter,
    validBefore,
    nonce,
  };
}

/** Verify a claim is fully processed */
export function isClaimFullyProcessed(claim: Claim): boolean {
  return claim.approved && claim.paid;
}

/** Get available program balance from program struct */
export function getAvailableProgramBalance(program: Program): bigint {
  return program.totalDonated - program.totalPaid;
}

/** Check if a program can accept more donations */
export function canAcceptDonations(program: Program): boolean {
  return !program.closed && program.totalDonated < program.goal;
}

/** Check if a claim can be paid */
export function canPayClaim(claim: Claim, program: Program): boolean {
  return (
    claim.approved &&
    !claim.paid &&
    !program.closed &&
    program.totalDonated - program.totalPaid >= claim.amount
  );
}

/** Re-export keccak256 for external use */
export { keccak256 };