# CipherFlow AI Treasury

Confidential treasury management dashboard powered by Zama FHEVM. CipherFlow keeps treasury balances, allocations, and analytics encrypted on-chain while enabling AI-guided strategy using only user-approved, sanitized summaries.

## Why it matters
Public finance systems leak sensitive strategy. CipherFlow encrypts treasury state end-to-end, so you can get AI recommendations and execute rebalances without exposing balances to the world.

## Monorepo structure
- apps/web: Next.js 15 App Router frontend
- packages/contracts: Hardhat + Solidity FHEVM contract
- packages/shared-abi: Shared ABI package (generated after compile)
- env.example: Environment variable template
- docs/prompt-7.md: Demo-day copy, pitch, and checklist

## Quickstart
```bash
npm install
copy env.example .env
npm run dev
```

## Environment variables
Required for frontend:
- NEXT_PUBLIC_SEPOLIA_RPC_URL
- NEXT_PUBLIC_RELAYER_URL (default is already set in env.example)
- NEXT_PUBLIC_CHAIN_ID (11155111)
- NEXT_PUBLIC_GATEWAY_CHAIN_ID (10901)
- NEXT_PUBLIC_TREASURY_ADDRESS

Required for AI:
- OPENAI_API_KEY
- OPENAI_MODEL (optional, default gpt-4o-mini)

Required for contracts:
- SEPOLIA_RPC_URL
- SEPOLIA_PRIVATE_KEY

## Key scripts
```bash
npm run dev
npm run contracts:compile
npm run contracts:test
npm run contracts:deploy
npm run abi:build
```

## Demo flow (short)
1. Connect wallet and switch to Sepolia.
2. Encrypt and submit a treasury deposit.
3. Update allocation and analytics with encrypted inputs.
4. Decrypt locally to reveal balance and health score.
5. Ask the AI copilot for a recommendation using a sanitized summary.

## Security note
The AI never receives decrypted on-chain state. Decryption happens locally in the wallet context, and only sanitized summaries are sent to the backend.
