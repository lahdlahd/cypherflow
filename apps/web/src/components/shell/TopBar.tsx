import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

export function TopBar() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <Badge>Institutional mode</Badge>
        <p className="mt-3 text-sm text-slate-400">
          Confidential treasury intelligence for high-stakes operations.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <Button variant="outline">Wallet connected</Button>
        <Button>Encrypt action</Button>
      </div>
    </div>
  );
}
