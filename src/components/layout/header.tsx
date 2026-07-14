"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, Search, Bell, User, MessageSquare, CheckSquare, Settings, Lock, LogOut, ChevronDown } from "lucide-react";
import { toast } from "sonner";
import { useSidebarStore } from "@/store/sidebar-store";
import { useNotificationStore } from "@/store/notification-store";
import { currentUser } from "@/data/users";
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { initials } from "@/lib/utils";

export function Header() {
  const { setMobileOpen, toggleCollapsed } = useSidebarStore();
  const { notifications, markAllRead, markRead } = useNotificationStore();
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-card/80 px-4 backdrop-blur lg:px-6">
      <button
        className="rounded-lg p-2 text-muted-foreground hover:bg-muted lg:hidden"
        onClick={() => setMobileOpen(true)}
      >
        <Menu className="h-5 w-5" />
      </button>
      <button
        className="hidden rounded-lg p-2 text-muted-foreground hover:bg-muted lg:flex"
        onClick={toggleCollapsed}
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="ml-auto flex items-center gap-1.5 sm:gap-3">
        <button
          className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
          onClick={() => toast.info("Search clicked")}
        >
          <Search className="h-5 w-5" />
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="relative rounded-lg p-2 text-muted-foreground hover:bg-muted">
              <Bell className="h-5 w-5" />
              {unread > 0 && (
                <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-white">
                  {unread}
                </span>
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 p-0">
            <div className="flex items-center justify-between px-4 py-3">
              <DropdownMenuLabel className="p-0 text-sm text-foreground">Notifications</DropdownMenuLabel>
              <button onClick={markAllRead} className="text-xs font-medium text-primary hover:underline">
                Mark all read
              </button>
            </div>
            <DropdownMenuSeparator className="m-0" />
            <div className="max-h-80 overflow-y-auto p-1.5">
              {notifications.map((n) => (
                <DropdownMenuItem key={n.id} onClick={() => markRead(n.id)} className="items-start gap-3">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={n.user.avatar} alt={n.user.name} />
                    <AvatarFallback>{initials(n.user.name)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-semibold">{n.user.name}</span> {n.message}
                    </p>
                    <p className="text-xs text-muted-foreground">{n.time}</p>
                  </div>
                  {!n.read && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />}
                </DropdownMenuItem>
              ))}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 rounded-xl p-1 pr-2 hover:bg-muted">
              <Avatar className="h-9 w-9">
                <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                <AvatarFallback>{initials(currentUser.name)}</AvatarFallback>
              </Avatar>
              <span className="hidden text-sm font-semibold sm:inline">ArtTemplate</span>
              <ChevronDown className="hidden h-4 w-4 text-muted-foreground sm:inline" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64">
            <div className="flex items-center gap-3 px-2 py-2">
              <Avatar className="h-10 w-10">
                <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                <AvatarFallback>{initials(currentUser.name)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-semibold">ArtTemplate</p>
                <p className="text-xs text-muted-foreground">Manager</p>
              </div>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/profile"><User className="h-4 w-4" /> My Profile</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/mail/inbox"><MessageSquare className="h-4 w-4" /> My Messages</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/tasks"><CheckSquare className="h-4 w-4" /> My Tasks</Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/settings"><Settings className="h-4 w-4" /> Settings</Link>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => toast("Screen locked (demo)")}>
              <Lock className="h-4 w-4" /> Lock Screen
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => toast.success("Logged out (demo)")} className="text-destructive focus:bg-destructive/10">
              <LogOut className="h-4 w-4" /> Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}