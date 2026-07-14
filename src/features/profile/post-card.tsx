"use client";

import { useState } from "react";
import { Heart, MessageCircle, Send, Play } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Post } from "@/types";
import { initials, cn } from "@/lib/utils";
import { currentUser } from "@/data/users";

export function PostCard({ post }: { post: Post }) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes);
  const [comments, setComments] = useState(post.comments);
  const [comment, setComment] = useState("");
  const [playing, setPlaying] = useState(false);

  const toggleLike = () => {
    setLiked((v) => !v);
    setLikes((n) => (liked ? n - 1 : n + 1));
  };

  const submitComment = () => {
    if (!comment.trim()) return;
    setComments((c) => [
      ...c,
      { id: `c-${Date.now()}`, author: currentUser.name, avatar: currentUser.avatar, text: comment, time: "just now", likes: 0 },
    ]);
    setComment("");
  };

  return (
    <Card className="overflow-hidden">
      <div className="flex items-center gap-3 p-5 pb-3">
        <Avatar><AvatarImage src={post.author.avatar} /><AvatarFallback>{initials(post.author.name)}</AvatarFallback></Avatar>
        <div>
          <p className="text-sm font-semibold">{post.author.name}</p>
          <p className="text-xs text-muted-foreground">{post.date}</p>
        </div>
      </div>

      {post.image && (
        <div className="relative mx-5 aspect-[16/9] overflow-hidden rounded-xl bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.image} alt="" className="h-full w-full object-cover" />
          {post.video && (
            <button
              onClick={() => setPlaying((p) => !p)}
              className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-lg transition-transform hover:scale-105"
            >
              <Play className={cn("h-6 w-6 text-foreground", playing && "text-primary")} />
            </button>
          )}
        </div>
      )}

      <div className="p-5">
        <p className="text-sm leading-relaxed text-muted-foreground">{post.text}</p>
        <div className="mt-4 flex items-center gap-5 text-sm text-muted-foreground">
          <button onClick={toggleLike} className={cn("flex items-center gap-1.5 transition-colors", liked && "text-destructive")}>
            <Heart className={cn("h-4 w-4", liked && "fill-destructive")} /> {likes}
          </button>
          <span className="flex items-center gap-1.5"><MessageCircle className="h-4 w-4" /> {comments.length}</span>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <input
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submitComment()}
            placeholder="Write a comment…"
            className="flex-1 rounded-lg border border-input bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button onClick={submitComment} className="text-primary hover:opacity-80"><Send className="h-4 w-4" /></button>
        </div>

        <div className="mt-4 space-y-4">
          {comments.map((c) => (
            <div key={c.id} className="flex gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.avatar} alt="" className="h-9 w-9 rounded-full object-cover" />
              <div>
                <p className="text-sm"><span className="font-semibold">{c.author}</span> <span className="text-xs text-muted-foreground">{c.time}</span></p>
                <p className="text-sm text-muted-foreground">{c.text}</p>
                <p className="mt-1 text-xs font-semibold text-muted-foreground">♥ {c.likes} · Reply</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
