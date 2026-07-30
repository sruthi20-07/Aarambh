"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";

export function SignupForm() {
  const supabase = createClient();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
        },
      },
    });


    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }


    router.push("/dashboard");
  }



  return (
    <div>

      <h2 className="text-3xl font-bold text-white mb-2">
        Create Account 🚀
      </h2>

      <p className="text-white/70 mb-8">
        Join the Aarambh campus ecosystem.
      </p>


      <form
        onSubmit={handleSignup}
        className="space-y-5"
      >


        {/* Name */}

        <div>
          <label className="text-sm text-white">
            Full Name
          </label>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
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



        {/* Email */}

        <div>
          <label className="text-sm text-white">
            SVECW Email
          </label>

          <input
            type="email"
            placeholder="example@svecw.edu.in"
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




        {/* Password */}

        <div>
          <label className="text-sm text-white">
            Password
          </label>

          <input
            type="password"
            placeholder="Create password"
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
          disabled:opacity-50
          "
        >
          {loading ? "Creating Account..." : "Create Account →"}
        </button>



        <p className="text-center text-sm text-white/70">

          Already have an account?{" "}

          <Link
            href="/login"
            className="text-purple-300 hover:text-white font-semibold"
          >
            Sign In
          </Link>

        </p>


      </form>

    </div>
  );
}