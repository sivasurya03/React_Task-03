"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { toast } from "sonner";
import { Search, Upload, Plus, ChevronRight, Trash2, LayoutGrid, List as ListIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { folders as seedFolders, files as seedFiles } from "@/data/files";
import { FileItem } from "@/types";
import { FileTypeIcon } from "@/features/file-manager/file-icon";
import { cn } from "@/lib/utils";

export default function FileManagerPage() {
  const [folders] = useState(seedFolders);
  const [files, setFiles] = useState<FileItem[]>(seedFiles);
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selected, setSelected] = useState<FileItem>(folders[1]);
  const [settings, setSettings] = useState({ sharing: true, backup: false, sync: false });

  const onDrop = useCallback((accepted: File[]) => {
    if (!accepted.length) return;
    const newFiles: FileItem[] = accepted.map((f) => ({
      id: `up-${Date.now()}-${f.name}`,
      name: f.name.replace(/\.[^/.]+$/, ""),
      type: "file",
      ext: f.name.split(".").pop(),
      size: `${(f.size / (1024 * 1024)).toFixed(1)} MB`,
      modified: "Just now",
      created: "Just now",
      owner: "ArtTemplate",
    }));
    setFiles((f) => [...newFiles, ...f]);
    toast.success(`${accepted.length} file(s) uploaded`);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  const filteredFiles = files.filter((f) => f.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[220px_1fr_300px]">
      {/* Folder tree */}
      <Card className="h-fit p-4">
        <p className="mb-3 text-xs font-semibold uppercase text-muted-foreground">Folders</p>
        <div className="space-y-1">
          {folders.map((f) => (
            <button
              key={f.id}
              onClick={() => setSelected(f)}
              className={cn(
                "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm hover:bg-muted",
                selected.id === f.id && "bg-primary/10 text-primary"
              )}
            >
              <FileTypeIcon type="folder" className="h-4 w-4" />
              <span className="flex-1 truncate">{f.name}</span>
              <ChevronRight className="h-3.5 w-3.5 opacity-50" />
            </button>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground"><Trash2 className="h-4 w-4" /> Trash</div>
      </Card>

      {/* Main */}
      <div>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <div className="relative max-w-sm flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pl-9" placeholder="Search…" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Button variant={view === "grid" ? "secondary" : "outline"} size="icon" onClick={() => setView("grid")}><LayoutGrid className="h-4 w-4" /></Button>
            <Button variant={view === "list" ? "secondary" : "outline"} size="icon" onClick={() => setView("list")}><ListIcon className="h-4 w-4" /></Button>
            <Button {...getRootProps()}><Upload className="h-4 w-4" /> Upload<input {...getInputProps()} /></Button>
          </div>
        </div>

        <div
          {...getRootProps()}
          className={cn(
            "mb-6 rounded-2xl border-2 border-dashed border-border p-6 text-center text-sm text-muted-foreground transition-colors",
            isDragActive && "border-primary bg-primary/5 text-primary"
          )}
        >
          <input {...getInputProps()} />
          Drag & drop files here, or click Upload
        </div>

        <p className="mb-3 text-lg font-bold">Folders</p>
        <div className={cn("mb-8 grid gap-4", view === "grid" ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" : "grid-cols-1")}>
          {folders.map((f) => (
            <button key={f.id} onClick={() => setSelected(f)} className="rounded-2xl border border-border p-4 text-left transition-colors hover:bg-muted/50">
              <FileTypeIcon type="folder" className="mb-2 h-9 w-9 text-amber-400" />
              <p className="truncate text-sm font-semibold">{f.name}</p>
              <p className="text-xs text-muted-foreground">{f.size}</p>
            </button>
          ))}
          <button onClick={() => toast.success("Folder created")} className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border p-4 text-muted-foreground hover:bg-muted/50">
            <Plus className="h-6 w-6" /> Add Folder
          </button>
        </div>

        <p className="mb-3 text-lg font-bold">Files</p>
        <div className={cn("grid gap-4", view === "grid" ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" : "grid-cols-1")}>
          {filteredFiles.map((f) => (
            <button key={f.id} onClick={() => setSelected(f)} className="rounded-2xl border border-border p-4 text-left transition-colors hover:bg-muted/50">
              <FileTypeIcon type="file" ext={f.ext} className="mb-2 h-9 w-9 text-primary" />
              <p className="truncate text-sm font-semibold">{f.name}</p>
              <p className="text-xs text-muted-foreground">{f.size}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Details panel */}
      <Card className="h-fit p-5">
        <div className="mb-4 flex flex-col items-center text-center">
          <FileTypeIcon type={selected.type} ext={selected.ext} className="mb-3 h-16 w-16 text-amber-400" />
          <p className="font-semibold">{selected.name}</p>
        </div>
        <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">Info</p>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-muted-foreground">Type</span><span>{selected.type === "folder" ? "Folder" : selected.ext?.toUpperCase()}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Size</span><span>{selected.size}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Owner</span><span>{selected.owner}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Modified</span><span>{selected.modified}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Created</span><span>{selected.created}</span></div>
        </div>
        <p className="mb-2 mt-5 text-xs font-semibold uppercase text-muted-foreground">Settings</p>
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between"><span>File Sharing</span><Switch checked={settings.sharing} onCheckedChange={(v) => setSettings((s) => ({ ...s, sharing: v }))} /></div>
          <div className="flex items-center justify-between"><span>Backup</span><Switch checked={settings.backup} onCheckedChange={(v) => setSettings((s) => ({ ...s, backup: v }))} /></div>
          <div className="flex items-center justify-between"><span>Sync</span><Switch checked={settings.sync} onCheckedChange={(v) => setSettings((s) => ({ ...s, sync: v }))} /></div>
        </div>
        <div className="mt-6">
          <div className="mb-1.5 flex justify-between text-xs text-muted-foreground"><span>Storage</span><span>70%</span></div>
          <Progress value={70} />
        </div>
      </Card>
    </div>
  );
}
