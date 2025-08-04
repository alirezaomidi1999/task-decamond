"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { AuthContextType, User } from "@/types/types";

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      if (pathname !== "/auth") {
        router.replace("/auth");
      }
    }
    setIsLoading(false);
  }, []);
  const privateRoutes = ["/dashboard"];
  const shouldProtect = privateRoutes.includes(pathname);

  return (
    <AuthContext.Provider value={{ user, setUser, isLoading }}>
      {shouldProtect && isLoading ? <p>Checking authenticatio...</p> : children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth باید داخل AuthProvider استفاده شود");
  return context;
}
