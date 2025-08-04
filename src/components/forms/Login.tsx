"use client";

import styles from "./Login.module.scss";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/button/Button";
import { Input } from "@/components/ui/input/Input";
import { useAuth } from "@/context/AuthContext";

const schema = z.object({
  phone: z.string().regex(/^09\d{9}$/, "شماره موبایل معتبر نیست"),
});

type FormData = z.infer<typeof schema>;

export default function AuthPage() {
  const router = useRouter();
  const { setUser } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async () => {
    try {
      const res = await fetch("https://randomuser.me/api/?results=1&nat=us");
      const json = await res.json();
      localStorage.setItem("user", JSON.stringify(json.results[0]));
      setUser(json.results[0]);
      router.push("/dashboard");
    } catch {
      alert("error in get user information");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <h1>Login</h1>
      <Input
        className={styles["inp-phonenumber"]}
        label="PhoneNumber"
        placeholder="09123456789"
        {...register("phone")}
        error={errors.phone?.message}
        disabled={isSubmitting}
      />
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "loading.." : "Submit"}
      </Button>
    </form>
  );
}
