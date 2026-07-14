"use client";
import { useState } from "react";
import { Calendar as CalendarIcon, MoreVertical } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { users } from "@/data/users";
import { initials } from "@/lib/utils";

export function NewFollowersCard() {
  const [following, setFollowing] = useState<Record<string, boolean>>({});
  return (
    <Card>
      <CardHeader>
        <CardTitle>New Followers</CardTitle>
        <div className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground">
          <CalendarIcon className="h-3.5 w-3.5" /> 19 Aug – 25 Aug
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {users.slice(6, 11).map((u) => (
          <div key={u.id} className="flex items-center gap-3">
            <Avatar><AvatarImage src={u.avatar} alt={u.name} /><AvatarFallback>{initials(u.name)}</AvatarFallback></Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{u.name}</p>
              <p className="truncate text-xs text-muted-foreground">{u.role}</p>
            </div>
            <Button
              size="sm"
              variant={following[u.id] ? "secondary" : "outline"}
              onClick={() => setFollowing((f) => ({ ...f, [u.id]: !f[u.id] }))}
            >
              {following[u.id] ? "Following" : "Follow"}
            </Button>
            <button className="text-muted-foreground hover:text-foreground"><MoreVertical className="h-4 w-4" /></button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
