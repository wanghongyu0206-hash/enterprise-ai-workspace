import { Bell, Search } from "lucide-react";

export function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <div className="text-lg font-semibold">
        Enterprise AI Workspace
      </div>

      <div className="flex items-center gap-4">
        <Search className="h-5 w-5 text-slate-500" />
        <Bell className="h-5 w-5 text-slate-500" />

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200">
          HW
        </div>
      </div>
    </header>
  );
}