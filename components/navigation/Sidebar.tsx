"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { name: "Dashboard", href: "/dashboard", icon: "🏠" },
  { name: "Career", href: "/career", icon: "🚀" },
  { name: "Mock Test", href: "/mock-test", icon: "📝" },
  { name: "Resources", href: "/resources", icon: "📚" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col w-64 fixed h-full bg-surface border-r border-slate-200">
      <div className="p-6">
        <Link href="/dashboard" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">EF</span>
          </div>
          <span className="text-xl font-bold text-text-primary">Engineered Futures</span>
        </Link>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname?.includes(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors",
                isActive
                  ? "bg-primary text-white"
                  : "text-text-secondary hover:bg-slate-100"
              )}
            >
              <span>{item.icon}</span>
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200">
        <div className="bg-primary/5 rounded-lg p-4">
          <h4 className="text-sm font-medium text-primary mb-2">Pro Tip</h4>
          <p className="text-xs text-primary/70">
            Complete 2 mock tests this week to improve your Python skills!
          </p>
        </div>
      </div>
    </aside>
  );
}
