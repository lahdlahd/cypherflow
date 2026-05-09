import { SidebarNav } from "./SidebarNav";
import { TopBar } from "./TopBar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.15),_transparent_55%),radial-gradient(circle_at_30%_30%,_rgba(251,191,36,0.12),_transparent_50%)]">
      <div className="mx-auto flex min-h-screen max-w-7xl">
        <SidebarNav />
        <main className="flex-1 px-6 pb-16 pt-10">
          <TopBar />
          <div className="mt-8 space-y-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
