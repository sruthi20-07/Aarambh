"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  BookOpen,
  GraduationCap,
  ArrowRight,
  AlertCircle,
  Loader2,
  CheckCircle2,
  LogIn,
  Sparkles,
} from "lucide-react";
import { signupSchema, SignupInput } from "@/lib/validations/auth";
import { getBranches, signUpUser, Branch } from "@/app/actions/auth";

interface SignupFormProps {
  initialBranches?: Branch[];
}

export function SignupForm({ initialBranches = [] }: SignupFormProps) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [branches, setBranches] = useState<Branch[]>(initialBranches);
  const [branchesLoading, setBranchesLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isDuplicateAccount, setIsDuplicateAccount] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      rollNumber: "",
      branchId: "",
      year: 1,
    },
  });

  const selectedYear = watch("year");

  const onSubmit = async (data: SignupInput) => {
    setServerError(null);
    setIsDuplicateAccount(false);

    try {
      const result = await signUpUser(data);
      if (result.success) {
        setShowSuccessModal(true);
        // Auto redirect to login page after 2.5 seconds
        setTimeout(() => {
          router.push("/login");
        }, 2500);
      } else {
        if (result.accountExists) {
          setIsDuplicateAccount(true);
        }
        setServerError(result.error || "Unable to complete registration. Please try again.");
      }
    } catch (err: any) {
      setServerError(err.message || "An unexpected error occurred during signup.");
    }
  };

  return (
    <div className="space-y-6">
      {/* SUCCESS MODAL */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border border-stone-200 shadow-2xl space-y-6 text-center animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto ring-8 ring-emerald-50">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" /> 🎉 Registration Successful
              </div>
              <h3 className="text-2xl font-extrabold text-stone-900 font-serif tracking-tight">
                Welcome to Aarambh!
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed font-medium">
                Your student profile has been created successfully. You can now sign in with your email and password.
              </p>
            </div>

            <div className="p-3 bg-stone-50 rounded-2xl border border-stone-200/80 text-xs text-stone-500 font-mono animate-pulse">
              Redirecting to login page in 2 seconds...
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => router.push("/login")}
                className="flex-1 py-3 px-5 rounded-2xl bg-[#991b1b] hover:bg-[#7f1d1d] text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                <span>Go to Login Now</span>
              </button>
              <button
                type="button"
                onClick={() => router.push("/")}
                className="py-3 px-5 rounded-2xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-sm transition"
              >
                Home
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header text */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md bg-rose-100/80 text-[#991b1b] border border-rose-200">
          <GraduationCap className="w-3.5 h-3.5" />
          Join SVECW Student Hub
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight font-serif">
          Create your Aarambh Account
        </h2>
        <p className="text-sm text-stone-600">
          Sign up with your details to access your campus ecosystem.
        </p>
      </div>

      {/* Server Error / Duplicate Account Alert */}
      {serverError && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs sm:text-sm font-medium flex items-start gap-3 animate-in fade-in duration-200 shadow-2xs">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div className="space-y-2 flex-1">
            <p className="font-bold text-rose-950">Registration Info</p>
            <p className="text-rose-800 leading-relaxed font-medium">{serverError}</p>
            {isDuplicateAccount && (
              <button
                type="button"
                onClick={() => router.push("/login")}
                className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#991b1b] text-white font-bold text-xs shadow-xs hover:bg-[#7f1d1d] transition"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Go to Sign In Instead</span>
              </button>
            )}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {/* Full Name */}
        <div className="space-y-1.5">
          <label htmlFor="signup-name" className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
            Full Name
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="signup-name"
              type="text"
              placeholder="e.g. Bandaru Sridevi"
              {...register("fullName")}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-stone-50 border ${
                errors.fullName
                  ? "border-rose-500 bg-rose-50/40 text-stone-900 focus:ring-2 focus:ring-rose-500/20"
                  : "border-stone-300 focus:border-[#991b1b] focus:ring-2 focus:ring-[#991b1b]/15"
              } outline-none transition-all duration-200 text-stone-900 placeholder:text-stone-400 font-medium`}
            />
          </div>
          {errors.fullName && (
            <p className="text-xs text-rose-600 font-medium flex items-center gap-1.5 mt-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.fullName.message}</span>
            </p>
          )}
        </div>

        {/* Email & Roll Number Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Roll Number */}
          <div className="space-y-1.5">
            <label htmlFor="signup-roll" className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
              SVECW Roll Number
            </label>
            <div className="relative">
              <span className="text-xs font-mono font-bold text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2">
                #
              </span>
              <input
                id="signup-roll"
                type="text"
                placeholder="22B91A0501"
                {...register("rollNumber")}
                className={`w-full pl-9 pr-4 py-2.5 rounded-xl text-sm bg-stone-50 border ${
                  errors.rollNumber
                    ? "border-rose-500 bg-rose-50/40 text-stone-900 focus:ring-2 focus:ring-rose-500/20"
                    : "border-stone-300 focus:border-[#991b1b] focus:ring-2 focus:ring-[#991b1b]/15"
                } outline-none transition-all duration-200 text-stone-900 placeholder:text-stone-400 font-medium font-mono uppercase`}
              />
            </div>
            {errors.rollNumber && (
              <p className="text-xs text-rose-600 font-medium flex items-center gap-1.5 mt-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.rollNumber.message}</span>
              </p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label htmlFor="signup-email" className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
              College Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="signup-email"
                type="email"
                placeholder="student@svecw.edu.in"
                {...register("email")}
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-stone-50 border ${
                  errors.email
                    ? "border-rose-500 bg-rose-50/40 text-stone-900 focus:ring-2 focus:ring-rose-500/20"
                    : "border-stone-300 focus:border-[#991b1b] focus:ring-2 focus:ring-[#991b1b]/15"
                } outline-none transition-all duration-200 text-stone-900 placeholder:text-stone-400 font-medium`}
              />
            </div>
            {errors.email && (
              <p className="text-xs text-rose-600 font-medium flex items-center gap-1.5 mt-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.email.message}</span>
              </p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-1.5 sm:col-span-2">
            <label htmlFor="signup-password" className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
              Password (min 6 chars, A-Z, 0-9)
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="signup-password"
                type={showPassword ? "text" : "password"}
                placeholder="Min 6 chars (Uppercase, Lowercase, Number)"
                {...register("password")}
                className={`w-full pl-10 pr-9 py-2.5 rounded-xl text-sm bg-stone-50 border ${
                  errors.password
                    ? "border-rose-500 bg-rose-50/40 text-stone-900 focus:ring-2 focus:ring-rose-500/20"
                    : "border-stone-300 focus:border-[#991b1b] focus:ring-2 focus:ring-[#991b1b]/15"
                } outline-none transition-all duration-200 text-stone-900 placeholder:text-stone-400 font-medium`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 p-1"
              >
                {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-rose-600 font-medium flex items-center gap-1.5 mt-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.password.message}</span>
              </p>
            )}
          </div>
        </div>

        {/* Branch & Year Selection Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Branch Dropdown */}
          <div className="space-y-1.5">
            <label htmlFor="signup-branch" className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
              Branch / Department
            </label>
            <div className="relative">
              <BookOpen className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                id="signup-branch"
                {...register("branchId")}
                disabled={branchesLoading}
                className={`w-full pl-10 pr-8 py-2.5 rounded-xl text-sm bg-stone-50 border appearance-none ${
                  errors.branchId
                    ? "border-rose-500 bg-rose-50/40 text-stone-900 focus:ring-2 focus:ring-rose-500/20"
                    : "border-stone-300 focus:border-[#991b1b] focus:ring-2 focus:ring-[#991b1b]/15"
                } outline-none transition-all duration-200 text-stone-900 font-medium cursor-pointer`}
              >
                <option value="">Select Branch</option>
                {branches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name} ({b.code})
                  </option>
                ))}
              </select>
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400 text-xs">
                ▼
              </div>
            </div>
            {errors.branchId && (
              <p className="text-xs text-rose-600 font-medium flex items-center gap-1.5 mt-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.branchId.message}</span>
              </p>
            )}
          </div>

          {/* Year Selector */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
              Current Year of Study
            </label>
            <div className="grid grid-cols-4 gap-1.5 p-1 bg-stone-100 rounded-xl border border-stone-200">
              {[1, 2, 3, 4].map((yearNum) => {
                const isSelected = selectedYear === yearNum;
                return (
                  <button
                    key={yearNum}
                    type="button"
                    onClick={() => setValue("year", yearNum, { shouldValidate: true })}
                    className={`py-1.5 rounded-lg text-xs font-bold transition-all duration-150 ${
                      isSelected
                        ? "bg-[#991b1b] text-white shadow-sm"
                        : "text-stone-600 hover:bg-stone-200/80 hover:text-stone-900"
                    }`}
                  >
                    Year {yearNum}
                  </button>
                );
              })}
            </div>
            {errors.year && (
              <p className="text-xs text-rose-600 font-medium flex items-center gap-1.5 mt-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.year.message}</span>
              </p>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full mt-2 py-3.5 px-6 rounded-xl bg-[#991b1b] hover:bg-[#7f1d1d] active:bg-[#651717] text-white font-semibold text-sm shadow-lg shadow-rose-950/20 transition-all duration-200 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Creating your account...</span>
            </>
          ) : (
            <>
              <span>Complete Registration</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </>
          )}
        </button>

        <div className="text-center pt-2">
          <p className="text-xs text-stone-600 font-medium">
            Already have an Aarambh account?{" "}
            <Link href="/login" className="font-bold text-[#991b1b] hover:underline">
              Sign In Instead
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}
