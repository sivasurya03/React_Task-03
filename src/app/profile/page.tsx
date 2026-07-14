"use client";

import { useState } from "react";
import { Facebook, Twitter, Instagram } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { currentUser, users } from "@/data/users";
import { posts as seedPosts } from "@/data/posts";
import { initials } from "@/lib/utils";
import { CreatePost } from "@/features/profile/create-post";
import { PostCard } from "@/features/profile/post-card";
import { Post } from "@/types";

const photoUrls = [
  "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=300&q=80",
  "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=300&q=80",
  "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=300&q=80",
  "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=300&q=80",
  "https://images.unsplash.com/photo-1487147264018-f937fba0c817?w=300&q=80",
  "https://images.unsplash.com/photo-1520962880247-cfaf541c8724?w=300&q=80",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=300&q=80",
  "https://images.unsplash.com/photo-1533134486753-c833f0ed4866?w=300&q=80",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300&q=80",
];

export default function ProfilePage() {
  const [posts, setPosts] = useState<Post[]>(seedPosts);

  const addPost = (text: string) => {
    setPosts((p) => [
      {
        id: `post-${Date.now()}`,
        author: currentUser,
        date: "Just now",
        text,
        likes: 0,
        comments: [],
      },
      ...p,
    ]);
  };

  return (
    <div>
      <Card className="mb-6 overflow-hidden">
        <div
          className="h-48 w-full bg-cover bg-center sm:h-56"
          style={{ backgroundImage: `url(${currentUser.cover})` }}
        />
        <div className="flex flex-col gap-4 px-6 pb-6 sm:flex-row sm:items-start">
          <Avatar className="-mt-12 h-28 w-28 shrink-0 border-4 border-card shadow-lg">
            <AvatarImage src={currentUser.avatar} />
            <AvatarFallback>{initials(currentUser.name)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 pt-3">
            <h1 className="text-xl font-bold">{currentUser.name}</h1>
            <p className="text-sm text-muted-foreground">{currentUser.role}</p>
            <div className="mt-2 flex gap-3 text-muted-foreground">
              <Facebook className="h-4 w-4 cursor-pointer hover:text-primary" />
              <Twitter className="h-4 w-4 cursor-pointer hover:text-primary" />
              <Instagram className="h-4 w-4 cursor-pointer hover:text-primary" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-10 gap-y-2 pt-3 text-sm sm:pt-6">
            <div><p className="text-xs font-semibold text-muted-foreground">EMAIL</p><p>{currentUser.email}</p></div>
            <div><p className="text-xs font-semibold text-muted-foreground">BIRTHDAY</p><p>{currentUser.birthday}</p></div>
            <div><p className="text-xs font-semibold text-muted-foreground">PHONE</p><p>{currentUser.phone}</p></div>
            <div><p className="text-xs font-semibold text-muted-foreground">LOCATION</p><p>{currentUser.location}</p></div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[300px_1fr]">
        <div className="space-y-6">
          <Card className="p-5">
            <p className="mb-4 font-bold">Friends</p>
            <div className="space-y-4">
              {users.slice(0, 10).map((u) => (
                <div key={u.id} className="flex items-center gap-3">
                  <Avatar className="h-9 w-9"><AvatarImage src={u.avatar} /><AvatarFallback>{initials(u.name)}</AvatarFallback></Avatar>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{u.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{u.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <p className="mb-4 font-bold">Photos</p>
            <div className="grid grid-cols-3 gap-2">
              {photoUrls.map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={i} src={src} alt="" className="aspect-square w-full rounded-lg object-cover transition-transform hover:scale-[1.03]" />
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <CreatePost onPost={addPost} />
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
