import Link from "next/link";
import { Badge } from "../ui/badge";

const navItems = [
  { href: "/dashboard", label: "Treasury" },
  { href: "/analytics", label: "Analytics" },
  { href: "/assets", label: "Encrypted Assets" },
  { href: "/simulation", label: "Simulation" },
  { href: "/chat", label: "AI Agent" },
];

export function SidebarNav() {
  return (
    <aside className="hidden w-64 flex-col gap-10 border-r border-white/5 px-6 pb-10 pt-12 md:flex">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">CipherFlow</p>
        <h2 className="mt-2 text-2xl font-semibold text-slate-50">
          AI Treasury
        </h2>
        <Badge className="mt-4">Sepolia live</Badge>
      </div>
      <nav className="flex flex-col gap-2 text-sm">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-2xl px-4 py-3 text-slate-200 transition hover:bg-white/10"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto rounded-3xl border border-white/10 bg-white/5 p-4 text-xs text-slate-300">
        Encrypted allocations and balances are only decrypted in your wallet.
      </div>
    </aside>
  );
}
