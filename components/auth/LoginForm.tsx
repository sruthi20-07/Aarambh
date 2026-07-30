"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";

export function LoginForm() {

  const supabase = createClient();
  const router = useRouter();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false);



  async function handleLogin(e:React.FormEvent){

    e.preventDefault();

    setLoading(true);
    setError("");

    const {error}=await supabase.auth.signInWithPassword({
      email,
      password
    });


    if(error){
      setError(error.message);
      setLoading(false);
      return;
    }


    router.push("/dashboard");

  }



  return (

    <div
    className="
    rounded-3xl
    bg-white/10
    backdrop-blur-xl
    border
    border-white/20
    shadow-2xl
    p-8
    "
    >


      <h2 className="
      text-3xl
      font-bold
      text-white
      mb-2
      text-center
      ">
        Welcome Back 👋
      </h2>


      <p className="
      text-white/70
      text-center
      mb-8
      ">
        Continue your Aarambh journey
      </p>



      <form
      onSubmit={handleLogin}
      className="space-y-5"
      >


        <div>

          <label className="text-sm text-white">
            Email
          </label>


          <input

          type="email"

          placeholder="Enter your email"

          value={email}

          onChange={(e)=>setEmail(e.target.value)}

          className="
          mt-2
          w-full
          rounded-xl
          bg-white/10
          border
          border-white/30
          px-4
          py-3
          text-white
          placeholder:text-white/50
          outline-none
          focus:ring-2
          focus:ring-purple-400
          "

          required

          />

        </div>




        <div>

          <label className="text-sm text-white">
            Password
          </label>


          <input

          type="password"

          placeholder="Enter password"

          value={password}

          onChange={(e)=>setPassword(e.target.value)}

          className="
          mt-2
          w-full
          rounded-xl
          bg-white/10
          border
          border-white/30
          px-4
          py-3
          text-white
          placeholder:text-white/50
          outline-none
          focus:ring-2
          focus:ring-purple-400
          "

          required

          />

        </div>




        {error && (

          <p className="text-red-300 text-sm">
            {error}
          </p>

        )}




        <button

        type="submit"

        disabled={loading}

        className="
        w-full
        rounded-xl
        bg-gradient-to-r
        from-purple-500
        to-indigo-600
        py-3
        text-white
        font-semibold
        hover:scale-[1.02]
        transition
        "

        >

        {loading ? "Signing In..." : "Continue →"}

        </button>



        <p className="
        text-center
        text-sm
        text-white/70
        ">

        Don't have an account?{" "}

        <Link
        href="/signup"
        className="
        text-purple-300
        font-semibold
        hover:text-white
        "
        >
        Create Account
        </Link>

        </p>



      </form>


    </div>

  );

}