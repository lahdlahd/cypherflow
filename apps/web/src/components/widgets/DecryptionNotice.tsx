import { GlassPanel } from "./GlassPanel";

export function DecryptionNotice() {
  return (
    <GlassPanel className="p-6">
      <h3 className="text-lg font-semibold">Decryption control</h3>
      <p className="mt-3 text-sm text-slate-300">
        Your wallet signs decryption requests. No decrypted state is persisted
        on-chain or in the backend.
      </p>
    </GlassPanel>
  );
}
