"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Users } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { projects } from "@/data/projects";
import { initTasksFor } from "@/features/projects/project-tasks";
import { initials } from "@/lib/utils";

export default function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const project = projects.find((p) => p.id === id);
  if (!project) return notFound();
  const tasks = initTasksFor(project.name);

  return (
    <div>
      <Link href="/projects" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to Projects
      </Link>

      <Card className="mb-6 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl text-2xl" style={{ background: `${project.color}1a` }}>{project.icon}</div>
            <div>
              <h1 className="text-xl font-bold">{project.name}</h1>
              <p className="text-sm text-muted-foreground">{project.client}</p>
            </div>
          </div>
          <Badge variant={project.status === "completed" ? "default" : project.status === "on-hold" ? "warning" : "secondary"}>
            {project.status.replace("-", " ")}
          </Badge>
        </div>
        <p className="mt-4 max-w-2xl text-sm text-muted-foreground">{project.description}</p>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div>
            <div className="mb-1.5 flex justify-between text-sm"><span className="text-muted-foreground">Progress</span><span className="font-semibold">{project.progress}%</span></div>
            <Progress value={project.progress} />
          </div>
          <div className="flex items-center gap-2 text-sm"><Clock className="h-4 w-4 text-muted-foreground" /> {project.daysLeft}</div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <div className="flex -space-x-2">
              {project.members.map((m) => (
                <Avatar key={m.id} className="h-7 w-7 border-2 border-card"><AvatarImage src={m.avatar} /><AvatarFallback>{initials(m.name)}</AvatarFallback></Avatar>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {(["To Do", "In Progress", "Completed"] as const).map((col, i) => (
          <Card key={col}>
            <CardHeader><CardTitle>{col}</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {tasks.filter((t) => t.col === i).map((t) => (
                <div key={t.title} className="rounded-xl border border-border p-3">
                  <p className="text-sm font-medium">{t.title}</p>
                  <p className="text-xs text-muted-foreground">{t.desc}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
