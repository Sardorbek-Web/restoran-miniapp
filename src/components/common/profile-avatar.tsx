"use client";

import Image from "next/image";
import { UserRound } from "lucide-react";

export default function ProfileAvatar({
  name,
  photoUrl,
}: {
  name: string;
  photoUrl?: string;
}) {
  if (photoUrl) {
    return (
      <div className="relative h-16 w-16 overflow-hidden rounded-3xl border border-white/10 bg-white/10">
        <Image
          src={photoUrl}
          alt={name}
          fill
          className="object-cover"
          sizes="64px"
        />
      </div>
    );
  }

  return (
    <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-white/10 bg-white/10 text-white backdrop-blur">
      <UserRound className="h-7 w-7" />
    </div>
  );
}