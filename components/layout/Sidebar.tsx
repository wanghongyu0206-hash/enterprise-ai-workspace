import Link from "next/link";

const menus = [
  "Dashboard",
  "Conversation",
  "Knowledge",
  "AI Agent",
  "Analytics",
  "Settings",
];

export function Sidebar() {
  return (
    <aside className="w-60 border-r bg-white">
      <nav className="flex flex-col gap-1 p-4">
        {menus.map((item) => (
          <Link
            key={item}
            href="#"
            className="rounded-lg px-3 py-2 text-sm hover:bg-slate-100"
          >
            {item}
          </Link>
        ))}
      </nav>
    </aside>
  );
}