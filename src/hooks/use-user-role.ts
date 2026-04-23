"use client";

import { useEffect, useState } from "react";
import { getUserRole } from "@/lib/api/get-user-role";

export function useUserRole(userId?: number) {
  const [role, setRole] = useState<"customer" | "admin">("customer");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRole = async () => {
      if (!userId) {
        setRole("customer");
        setLoading(false);
        return;
      }

      try {
        const result = await getUserRole(userId);
        setRole(result === "admin" ? "admin" : "customer");
      } catch (error) {
        console.error("USER ROLE LOAD ERROR:", error);
        setRole("customer");
      } finally {
        setLoading(false);
      }
    };

    loadRole();
  }, [userId]);

  return { role, loading };
}