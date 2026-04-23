"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTelegramUser } from "@/hooks/use-telegram-user";
import { useUserRole } from "@/hooks/use-user-role";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { user, loading: userLoading } = useTelegramUser();
  const { role, loading: roleLoading } = useUserRole(user?.id);

  useEffect(() => {
    if (!userLoading && !roleLoading && role !== "admin") {
      router.replace("/");
    }
  }, [role, userLoading, roleLoading, router]);

  if (userLoading || roleLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#09090B] text-white">
        Tekshirilmoqda...
      </div>
    );
  }

  if (role !== "admin") return null;

  return <>{children}</>;
}