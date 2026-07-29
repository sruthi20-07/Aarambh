import { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { SignupForm } from "@/components/auth/SignupForm";
import { getBranches } from "@/app/actions/auth";

export const metadata: Metadata = {
  title: "Student Signup | Aarambh - SVECW Campus Portal",
  description: "Create your student profile on Aarambh with your verified SVECW roll number.",
};

export default async function SignupPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  const { data: branches } = await getBranches();

  return (
    <AuthLayout>
      <SignupForm initialBranches={branches || []} />
    </AuthLayout>
  );
}
