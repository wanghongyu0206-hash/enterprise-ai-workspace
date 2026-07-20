import { Bell, Search, Settings } from "lucide-react";

export function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <h1 className="text-lg font-semibold">
        Enterprise AI Workspace
      </h1>

      <div className="flex items-center gap-4">
        <Search className="h-5 w-5 text-slate-500" />
        <Bell className="h-5 w-5 text-slate-500" />
        <Settings className="h-5 w-5 text-slate-500" />

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
          HW
        </div>
      </div>
    </header>
  );
}