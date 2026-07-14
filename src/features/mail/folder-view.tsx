"use client";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { MailList } from "./mail-list";
import { MailReader } from "./mail-reader";
import { useMailStore } from "@/store/mail-store";
import { Mail } from "@/types";

export function FolderView({ folder }: { folder: Mail["folder"] | "important" }) {
  const { mails, selectedId } = useMailStore();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("recent");

  const filtered = useMemo(() => {
    let list = folder === "important" ? mails.filter((m) => m.important) : mails.filter((m) => m.folder === folder);
    if (query) list = list.filter((m) => m.subject.toLowerCase().includes(query.toLowerCase()) || m.from.name.toLowerCase().includes(query.toLowerCase()));
    if (sort === "unread") list = [...list].filter((m) => m.starred);
    return list;
  }, [mails, folder, query, sort]);

  const selected = filtered.find((m) => m.id === selectedId) ?? filtered[0];
  const idx = filtered.findIndex((m) => m.id === selected?.id);

  return (
    <div className="grid grid-cols-1 md:grid-cols-[340px_1fr]" style={{ minHeight: "calc(100vh - 140px)" }}>
      <div className="flex flex-col border-b border-border md:border-b-0 md:border-r">
        <div className="flex items-center gap-2 border-b border-border p-3">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pl-9" placeholder="Search…" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <Select value={sort} onValueChange={setSort}>
            <SelectTrigger className="w-[110px]"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="recent">Recent</SelectItem>
              <SelectItem value="unread">Starred</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex-1 overflow-y-auto">
          <MailList mails={filtered} />
        </div>
      </div>
      <div className="hidden md:block">
        <MailReader mail={selected} index={Math.max(idx, 0)} total={filtered.length} />
      </div>
    </div>
  );
}
