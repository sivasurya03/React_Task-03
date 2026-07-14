"use client";

import { useMemo, useState } from "react";
import { Search, Plus, SlidersHorizontal } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogBody, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { ProjectCard } from "@/features/projects/project-card";
import { projects as seed } from "@/data/projects";
import { EmptyState } from "@/components/shared/empty-state";
import { FolderKanban } from "lucide-react";

export default function ProjectsPage() {
  const [projects, setProjects] = useState(seed);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("recent");
  const [tab, setTab] = useState("all");
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [client, setClient] = useState("");

  const filtered = useMemo(() => {
    let list = projects;
    if (tab === "started") list = list.filter((p) => p.status === "started");
    if (tab === "hold") list = list.filter((p) => p.status === "on-hold");
    if (tab === "completed") list = list.filter((p) => p.status === "completed");
    if (query) list = list.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.client.toLowerCase().includes(query.toLowerCase()));
    if (sort === "progress") list = [...list].sort((a, b) => b.progress - a.progress);
    if (sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [projects, tab, query, sort]);

  const counts = {
    all: projects.length,
    started: projects.filter((p) => p.status === "started").length,
    hold: projects.filter((p) => p.status === "on-hold").length,
    completed: projects.filter((p) => p.status === "completed").length,
  };

  const addProject = () => {
    if (!name || !client) return toast.error("Name and client are required");
    setProjects((p) => [
      { id: `p-${Date.now()}`, name, client, icon: "📁", color: "#22a86a", description: "New project awaiting scope details.", progress: 0, status: "started", daysLeft: "2 weeks left", members: [] },
      ...p,
    ]);
    toast.success("Project created");
    setName(""); setClient(""); setOpen(false);
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Projects</h1>
        <Button onClick={() => setOpen(true)}><Plus className="h-4 w-4" /> Add Project</Button>
      </div>

      <Tabs value={tab} onValueChange={setTab} className="mb-4">
        <TabsList>
          <TabsTrigger value="all">All <span className="ml-1 rounded-full bg-muted px-1.5 text-xs">{counts.all}</span></TabsTrigger>
          <TabsTrigger value="started">Started <span className="ml-1 rounded-full bg-muted px-1.5 text-xs">{counts.started}</span></TabsTrigger>
          <TabsTrigger value="hold">On Hold <span className="ml-1 rounded-full bg-muted px-1.5 text-xs">{counts.hold}</span></TabsTrigger>
          <TabsTrigger value="completed">Completed <span className="ml-1 rounded-full bg-muted px-1.5 text-xs">{counts.completed}</span></TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="relative max-w-xs flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="pl-9" placeholder="Search projects…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <Select value={sort} onValueChange={setSort}>
          <SelectTrigger className="w-[160px]"><SlidersHorizontal className="mr-1 h-3.5 w-3.5" /><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="recent">Most Recent</SelectItem>
            <SelectItem value="progress">Progress</SelectItem>
            <SelectItem value="az">A - Z</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {filtered.length ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>
      ) : (
        <EmptyState icon={FolderKanban} title="No projects found" description="Try a different search term or filter." />
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Add Project</DialogTitle></DialogHeader>
          <DialogBody>
            <div className="space-y-1.5"><Label>Project Name</Label><Input value={name} onChange={(e) => setName(e.target.value)} /></div>
            <div className="space-y-1.5"><Label>Client</Label><Input value={client} onChange={(e) => setClient(e.target.value)} /></div>
          </DialogBody>
          <DialogFooter><Button onClick={addProject} className="w-full">Create Project</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
