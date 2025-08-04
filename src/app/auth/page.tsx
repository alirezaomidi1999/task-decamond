"use client";
import Login from "@/components/forms/Login";
import styles from "./AuthForm.module.scss";
export default function AuthPage() {
  return (
    <div className={styles.container}>
      <Login />
    </div>
  );
}
