CipherFlowTreasury

This contract uses Zama FHEVM encrypted integers (euint64) for balances,
allocations, analytics, and portfolio memory. The FHEVM import path assumes
the standard Zama toolchain exposes fhevm/TFHE.sol. If your setup uses a
custom path, update the import accordingly.
