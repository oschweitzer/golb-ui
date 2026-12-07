import type { Metadata } from "next";
import { LoginForm } from "@/components/LoginForm";

export const metadata: Metadata = { title: "Login - Golb" };

export default function Page() {
  return <LoginForm />;
}
