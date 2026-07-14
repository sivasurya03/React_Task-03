"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, X, Search } from "lucide-react";
import { navItems } from "@/lib/nav";
import { useSidebarStore } from "@/store/sidebar-store";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

function NavLink({ item, collapsed }: { item: (typeof navItems)[number]; collapsed: boolean }) {
  const pathname = usePathname();
  const isChildActive = item.children?.some((c) => pathname === c.href);
  const isActive = pathname === item.href || isChildActive;
  const [open, setOpen] = React.useState(!!isChildActive);

  if (item.children && !collapsed) {
    return (
      <div>
        <button
          onClick={() => setOpen((o) => !o)}
          className={cn(
            "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors relative",
            isActive
              ? "bg-green-100 text-foreground font-semibold before:absolute before:left-0 before:top-0 before:h-full before:w-1 before:rounded-r-full before:bg-primary"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          <img src={item.icon} alt={item.label} className="h-[18px] w-[18px] shrink-0 object-contain" />
          <span className="flex-1 text-left">{item.label}</span>
          {item.badge ? <Badge className="bg-red-500 text-white">{item.badge}</Badge> : null}
          <ChevronDown className={cn("h-4 w-4 shrink-0 transition-transform", open && "rotate-180")} />
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="overflow-hidden"
            >
              <div className="ml-[26px] mt-1 flex flex-col gap-0.5 border-l border-border pl-4">
                {item.children.map((c) => (
                  <Link
                    key={c.href}
                    href={c.href}
                    className={cn(
                      "rounded-lg px-3 py-2 text-sm transition-colors",
                      pathname === c.href ? "font-semibold text-primary" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      title={collapsed ? item.label : undefined}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors relative",
        collapsed && "justify-center",
        isActive
          ? "bg-green-100 text-foreground font-semibold before:absolute before:left-0 before:top-0 before:h-full before:w-1 before:rounded-r-full before:bg-primary"
          : "text-muted-foreground hover:bg-muted hover:text-foreground"
      )}
    >
      <img src={item.icon} alt={item.label} className="h-[18px] w-[18px] shrink-0 object-contain" />
      {!collapsed && <span className="flex-1">{item.label}</span>}
      {!collapsed && item.badge ? <Badge className="bg-red-500 text-white">{item.badge}</Badge> : null}
    </Link>
  );
}

export function Sidebar() {
  const { collapsed, mobileOpen, setMobileOpen } = useSidebarStore();

  const content = (
    <div className="flex h-full flex-col">
      <div className={cn("flex h-16 items-center gap-2 border-b border-border px-4", collapsed && "justify-center px-2")}>
        <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl">
          <img src="/logo-icon.png" alt="Logo" className="h-full w-full object-cover" />
        </div>
        {!collapsed && <span className="text-lg font-bold tracking-tight">FLOWER</span>}
        <button
          onClick={() => setMobileOpen(false)}
          className="ml-auto rounded-lg p-1.5 text-muted-foreground hover:bg-muted lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {!collapsed && (
        <div className="px-4 pt-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder="Search anything"
              className="w-full rounded-lg border-none bg-muted py-2 pl-9 pr-3 text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
        </div>
      )}

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {!collapsed && (
          <p className="px-3 pb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Main Menu
          </p>
        )}
        {navItems.map((item) => (
          <NavLink key={item.label} item={item} collapsed={collapsed} />
        ))}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <aside
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 border-r border-border bg-card transition-[width] duration-200 lg:block",
          collapsed ? "w-[76px]" : "w-[260px]"
        )}
      >
        {content}
      </aside>

      {/* Mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "tween", duration: 0.2 }}
              className="fixed inset-y-0 left-0 z-50 w-[280px] bg-card shadow-popover lg:hidden"
            >
              {content}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}