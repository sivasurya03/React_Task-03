"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useTheme } from "next-themes";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { currentUser } from "@/data/users";
import { initials } from "@/lib/utils";

const accentColors = ["#22a86a", "#2563eb", "#9333ea", "#dc2626", "#ea580c", "#0d9488"];

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [accent, setAccent] = useState(accentColors[0]);
  const [notifs, setNotifs] = useState({ email: true, push: false, sms: false });

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>

      <Card>
        <CardHeader><CardTitle>Profile</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16"><AvatarImage src={currentUser.avatar} /><AvatarFallback>{initials(currentUser.name)}</AvatarFallback></Avatar>
            <Button variant="outline" onClick={() => toast.success("Avatar updated (demo)")}>Change Avatar</Button>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5"><Label>Full Name</Label><Input defaultValue={currentUser.name} /></div>
            <div className="space-y-1.5"><Label>Email</Label><Input defaultValue={currentUser.email} /></div>
            <div className="space-y-1.5"><Label>Phone</Label><Input defaultValue={currentUser.phone} /></div>
            <div className="space-y-1.5"><Label>Location</Label><Input defaultValue={currentUser.location} /></div>
          </div>
          <Button onClick={() => toast.success("Profile saved")}>Save Changes</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Appearance</CardTitle></CardHeader>
        <CardContent className="space-y-5">
          <div className="flex items-center justify-between">
            <div><p className="text-sm font-medium">Dark Mode</p><p className="text-xs text-muted-foreground">Toggle the interface color scheme</p></div>
            <Switch checked={theme === "dark"} onCheckedChange={(v) => setTheme(v ? "dark" : "light")} />
          </div>
          <div>
            <p className="mb-2 text-sm font-medium">Accent Color</p>
            <div className="flex gap-2">
              {accentColors.map((c) => (
                <button
                  key={c}
                  onClick={() => { setAccent(c); toast.success("Accent color updated"); }}
                  className="h-8 w-8 rounded-full ring-offset-2 transition-transform hover:scale-110"
                  style={{ background: c, boxShadow: accent === c ? `0 0 0 2px ${c}` : undefined }}
                />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Notifications</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {(["email", "push", "sms"] as const).map((k) => (
            <div key={k} className="flex items-center justify-between">
              <p className="text-sm font-medium capitalize">{k} Notifications</p>
              <Switch checked={notifs[k]} onCheckedChange={(v) => setNotifs((n) => ({ ...n, [k]: v }))} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
