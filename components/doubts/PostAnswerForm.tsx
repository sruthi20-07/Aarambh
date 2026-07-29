"use client";

import React, { useState } from "react";
import { Send, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { postAnswer } from "@/app/actions/doubts";

interface PostAnswerFormProps {
  doubtId: string;
  onAnswerSubmitted: () => void;
}

export function PostAnswerForm({ doubtId, onAnswerSubmitted }: PostAnswerFormProps) {
  const [answerText, setAnswerText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!answerText.trim()) return;

    setError(null);
    setLoading(true);

    const res = await postAnswer(doubtId, answerText);
    setLoading(false);

    if (!res.success) {
      setError(res.error || "Failed to submit answer. Please try again.");
    } else {
      setSuccess(true);
      setAnswerText("");
      setTimeout(() => {
        setSuccess(false);
        onAnswerSubmitted();
      }, 1000);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-md space-y-4">
      <h3 className="text-base font-extrabold text-stone-900 font-serif">
        Post Your Answer
      </h3>

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Answer submitted! Updating discussion thread...</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <textarea
          value={answerText}
          onChange={(e) => setAnswerText(e.target.value)}
          rows={4}
          placeholder="Write your explanation or code solution clearly to help your fellow student..."
          className="w-full px-4 py-3 rounded-2xl text-sm bg-stone-50 border border-stone-300 focus:border-[#991b1b] focus:ring-2 focus:ring-[#991b1b]/15 outline-none font-medium text-stone-900 resize-y"
          required
        />

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading || !answerText.trim()}
            className="py-2.5 px-6 rounded-xl bg-[#991b1b] hover:bg-[#7f1d1d] active:bg-[#651717] text-white font-bold text-xs shadow-md transition flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Submitting Answer...</span>
              </>
            ) : (
              <>
                <span>Post Answer</span>
                <Send className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
