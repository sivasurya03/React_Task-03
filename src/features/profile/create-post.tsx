"use client";
import { useState } from "react";
import { Paperclip, Smile, ImageIcon } from "lucide-react";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { currentUser } from "@/data/users";
import { initials } from "@/lib/utils";

export function CreatePost({ onPost }: { onPost: (text: string) => void }) {
  const [text, setText] = useState("");
  return (
    <Card className="p-5">
      <div className="flex gap-3">
        <Avatar><AvatarImage src={currentUser.avatar} /><AvatarFallback>{initials(currentUser.name)}</AvatarFallback></Avatar>
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write something…"
          className="min-h-[44px] resize-none border-none bg-transparent px-0 focus-visible:ring-0"
        />
      </div>
      <div className="mt-3 flex items-center justify-between">
        <Button
          onClick={() => {
            if (!text.trim()) return toast.error("Write something first");
            onPost(text);
            setText("");
            toast.success("Post published");
          }}
        >
          Post
        </Button>
        <div className="flex gap-3 text-muted-foreground">
          <Paperclip className="h-5 w-5 cursor-pointer hover:text-foreground" />
          <Smile className="h-5 w-5 cursor-pointer hover:text-foreground" />
          <ImageIcon className="h-5 w-5 cursor-pointer hover:text-foreground" />
        </div>
      </div>
    </Card>
  );
}
