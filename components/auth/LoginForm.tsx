"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle, Loader2, KeyRound, CheckCircle2, X } from "lucide-react";
import { loginSchema, LoginInput } from "@/lib/validations/auth";
import { signInUser, resetPassword } from "@/app/actions/auth";

export function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  // Forgot password modal/card states
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetLoading, setResetLoading] = useState(false);
  const [resetStatus, setResetStatus] = useState<{ success: boolean; message: string } | null>(null);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginInput) => {
    setServerError(null);
    try {
      const result = await signInUser(data);
      console.log("[LoginForm] signInUser result:", result);

      if (!result.success) {
        setServerError(result.error || "Login failed");
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err: any) {
      console.error("[LoginForm] Error during submission:", err);
      setServerError(err.message || "An unexpected error occurred during login.");
    }
  };

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetStatus(null);
    setResetLoading(true);

    const targetEmail = resetEmail.trim() || getValues("email").trim();
    if (!targetEmail) {
      setResetStatus({ success: false, message: "Please enter your college email address." });
      setResetLoading(false);
      return;
    }

    const res = await resetPassword(targetEmail);
    setResetStatus({
      success: res.success,
      message: res.message || res.error || "Password reset link sent to your college email.",
    });
    setResetLoading(false);
  };

  const openForgotModal = () => {
    setResetStatus(null);
    const currentEmail = getValues("email");
    if (currentEmail) {
      setResetEmail(currentEmail);
    }
    setShowForgotModal(true);
  };

  return (
    <div className="space-y-6">
      {/* Header text */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md bg-amber-100/70 text-amber-900 border border-amber-200">
          <span className="w-2 h-2 rounded-full bg-[#991b1b]" />
          Welcome back, Vishnuite!
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight font-serif">
          Sign in to Aarambh
        </h2>
        <p className="text-sm text-stone-600">
          Enter your registered college email and password to continue.
        </p>
      </div>

      {/* Top Server Error Alert if sign in fails */}
      {serverError && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm font-medium flex items-start gap-3 animate-in fade-in duration-200">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold">Sign In Notice</p>
            <p className="text-rose-700 leading-relaxed">{serverError}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        {/* Email Field */}
        <div className="space-y-1.5">
          <label htmlFor="login-email" className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
            College Email
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="login-email"
              type="email"
              placeholder="e.g. 21B91A0501@svecw.edu.in"
              {...register("email")}
              className={`w-full pl-10 pr-4 py-3 rounded-xl text-sm bg-stone-50 border ${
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

        {/* Password Field */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="login-password" className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
              Password
            </label>
            <button
              type="button"
              onClick={openForgotModal}
              className="text-xs font-semibold text-[#991b1b] hover:text-[#7f1d1d] hover:underline"
            >
              Forgot password?
            </button>
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              {...register("password")}
              className={`w-full pl-10 pr-11 py-3 rounded-xl text-sm bg-stone-50 border ${
                errors.password
                  ? "border-rose-500 bg-rose-50/40 text-stone-900 focus:ring-2 focus:ring-rose-500/20"
                  : "border-stone-300 focus:border-[#991b1b] focus:ring-2 focus:ring-[#991b1b]/15"
              } outline-none transition-all duration-200 text-stone-900 placeholder:text-stone-400 font-medium`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 p-1"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.password && (
            <p className="text-xs text-rose-600 font-medium flex items-center gap-1.5 mt-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.password.message}</span>
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 px-6 rounded-xl bg-[#991b1b] hover:bg-[#7f1d1d] active:bg-[#651717] text-white font-semibold text-sm shadow-lg shadow-rose-950/20 transition-all duration-200 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Signing in...</span>
            </>
          ) : (
            <>
              <span>Sign In to Dashboard</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </>
          )}
        </button>
      </form>

      {/* Forgot Password Dialog / Drawer Overlay */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-stone-200 relative space-y-5">
            <button
              onClick={() => setShowForgotModal(false)}
              className="absolute top-5 right-5 text-stone-400 hover:text-stone-600 p-1 rounded-lg hover:bg-stone-100 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-[#991b1b] flex items-center justify-center">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-serif text-stone-900">Reset Password</h3>
                <p className="text-xs text-stone-500">We'll send a password recovery link to your email</p>
              </div>
            </div>

            {resetStatus && (
              <div
                className={`p-3.5 rounded-xl text-xs font-medium flex items-start gap-2.5 ${
                  resetStatus.success
                    ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                    : "bg-rose-50 text-rose-800 border border-rose-200"
                }`}
              >
                {resetStatus.success ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                )}
                <span>{resetStatus.message}</span>
              </div>
            )}

            <form onSubmit={handleResetSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                  College Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="roll@svecw.edu.in"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] focus:ring-2 focus:ring-[#991b1b]/15 outline-none font-medium text-stone-900"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForgotModal(false)}
                  className="flex-1 py-2.5 text-xs font-semibold rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={resetLoading}
                  className="flex-1 py-2.5 text-xs font-semibold rounded-xl bg-[#991b1b] hover:bg-[#7f1d1d] text-white flex items-center justify-center gap-1.5 disabled:opacity-70"
                >
                  {resetLoading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <span>Send Reset Link</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
