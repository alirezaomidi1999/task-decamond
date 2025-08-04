"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { UserName } from "@/types/types";

export default function Page() {
  const { user, isLoading } = useAuth();
  console.log(user)
  const router = useRouter();
  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/auth");
    }
  }, [isLoading, user]);

  if (isLoading || !user) {
    return null;
  }
  const { title, first, last } = user?.name;

  return <h1>{`Welcome to the dashboard ${title} ${first} ${last}`}</h1>;
}
