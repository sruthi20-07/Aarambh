import { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import AuthLayout from "@/components/auth/AuthLayout";
import { SignupForm } from "@/components/auth/SignupForm";


export const metadata: Metadata = {
  title: "Create Account | Aarambh",
};


export default async function SignupPage() {

  const supabase = await createClient();

  const {
    data:{user},
  } = await supabase.auth.getUser();


  if(user){
    redirect("/dashboard");
  }


  return (
    <AuthLayout image="/campus/signup-campus.jpg">


      <Link 
        href="/"
        className="text-white"
      >
        ← Back to Home
      </Link>


      <SignupForm />

    </AuthLayout>
  );
}