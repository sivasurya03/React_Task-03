"use client";
import Link from "next/link";
import { MoreHorizontal, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Project } from "@/types";
import { initials } from "@/lib/utils";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.id}`}>
      <Card className="h-full p-5 transition-shadow hover:shadow-popover">
        <div className="mb-3 flex items-start justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl text-xl" style={{ background: `${project.color}1a` }}>
            {project.icon}
          </div>
          <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
        </div>
        <p className="font-semibold">{project.name}</p>
        <p className="mb-3 text-xs text-muted-foreground">{project.client}</p>
        <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">{project.description}</p>
        <div className="mb-4">
          <div className="mb-1.5 flex justify-between text-sm"><span className="text-muted-foreground">Progress</span><span className="font-semibold">{project.progress}%</span></div>
          <Progress value={project.progress} />
        </div>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 rounded-lg bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
            <Clock className="h-3.5 w-3.5" /> {project.daysLeft}
          </span>
          <div className="flex -space-x-2">
            {project.members.map((m) => (
              <Avatar key={m.id} className="h-7 w-7 border-2 border-card"><AvatarImage src={m.avatar} /><AvatarFallback>{initials(m.name)}</AvatarFallback></Avatar>
            ))}
          </div>
        </div>
      </Card>
    </Link>
  );
}
