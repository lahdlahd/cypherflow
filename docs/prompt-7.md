# CipherFlow AI Treasury — Demo Day Pack

## 1. Landing page copy
**Hero headline:**
CipherFlow AI Treasury

**Subheadline:**
Institutional-grade treasury management with encrypted balances, private allocations, and AI strategy on Zama FHEVM.

**Value bullets:**
- Encrypted balances and allocations on-chain
- AI strategy using sanitized summaries only
- Secure rebalancing via the Zama relayer
- Wallet-authorized decryption for every reveal

**Primary CTA:** Launch dashboard
**Secondary CTA:** Explore analytics

## 2. Elevator pitch (30 seconds)
CipherFlow is an AI treasury command center for Web3 organizations. We store balances, allocations, and analytics as encrypted integers on Zama FHEVM, so sensitive treasury state is never exposed on-chain. The AI copilot provides strategy using sanitized summaries approved by the user, and encrypted rebalances are submitted through the relayer. This delivers institutional-grade privacy and control without sacrificing automation.

## 3. Architecture diagram description
- Frontend: Next.js 15 + wagmi/viem handles wallet connection, encryption, and decryption.
- Relayer SDK: encrypts inputs, signs decryption, and submits confidential transactions.
- FHEVM Contract: stores encrypted balances, allocations, and treasury analytics per wallet.
- AI Layer: server actions consume sanitized summaries only, never raw on-chain data.
- Storage: tx history and UI state in local storage; no decrypted data persisted server-side.

## 4. Demo flow (stage narrative)
1. **Connect wallet** on Sepolia and confirm relayer readiness.
2. **Encrypt deposit** to show confidential inflow to the treasury.
3. **Update allocation** and **submit analytics** (score + risk) with encrypted inputs.
4. **Decrypt locally** to reveal balances and health score.
5. **Ask CipherFlow AI** for strategy using a sanitized summary.
6. **Simulate rebalance** and highlight how encrypted operations protect strategy.

## 5. README highlights (for judges)
- Privacy-preserving treasury analytics on public chains.
- Relayer-backed encryption and wallet-gated decryption.
- AI recommendations without exposing balances.
- Modular architecture: frontend, contract, AI layer.

## 6. Deployment checklist
- [ ] Set `.env` values (RPC, relayer, treasury address, OpenAI key).
- [ ] Compile and deploy the contract to Sepolia.
- [ ] Update `NEXT_PUBLIC_TREASURY_ADDRESS`.
- [ ] Start frontend with `npm run dev`.
- [ ] Verify wallet connects and relayer initializes.
- [ ] Run demo flow steps 1–6.

## 7. Judges presentation notes
- Highlight the problem: public treasuries expose strategy and risk.
- Explain how FHEVM encrypts balances and allocations on-chain.
- Emphasize user-gated decryption and AI on sanitized summaries.
- Show the relayer flow for confidential transactions.
- Close with vision: private, AI-native finance for DAOs and funds.

## 8. Feature summary
- Encrypted treasury balances (euint64)
- Encrypted allocation percentages
- Encrypted risk and treasury scores
- Confidential portfolio memory storage
- AI recommendations based on sanitized summaries
- Relayer-based encryption/decryption UX
- Transaction history and analytics dashboard

## 9. Technical innovation summary
CipherFlow combines FHEVM encrypted state with AI strategy. It keeps treasury data confidential while enabling real-time recommendations and execution. The relayer manages encryption and authorized decryption, and the AI layer only consumes user-approved summaries, closing the privacy gap in on-chain finance.

## 10. Confidentiality explanation (plain language)
Balances and allocations are encrypted before they touch the blockchain. Only the wallet that owns the treasury can decrypt the values. The AI assistant never sees decrypted blockchain data; it only sees a summary that the user provides. This keeps sensitive strategy private while still enabling automation.
