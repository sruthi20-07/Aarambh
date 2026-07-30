import { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import AuthLayout from "@/components/auth/AuthLayout";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Sign In | Aarambh - SVECW Campus Portal",
  description:
    "Sign in to Aarambh campus platform for Shri Vishnu Engineering College For Women students.",
};

export default async function LoginPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <AuthLayout image="/campus/login-campus.png">

      {/* Back To Home Button */}
      <div className="mb-6">
        <Link
          href="/"
          className="
            inline-flex
            items-center
            gap-2
            text-sm
            text-white/80
            hover:text-white
            transition
          "
        >
          ← Back to Home
        </Link>
      </div>


      {/* Login Form */}
      <LoginForm />

    </AuthLayout>
  );
}