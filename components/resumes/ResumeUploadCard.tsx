"use client";

import React, { useState, useRef } from "react";
import { uploadResume } from "@/app/actions/resumes";
import { Upload, FileText, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

interface ResumeUploadCardProps {
  onSuccess: () => void;
}

export function ResumeUploadCard({ onSuccess }: ResumeUploadCardProps) {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];

    setError(null);
    setSuccessMsg(null);

    // 1. Format validation (PDF only)
    if (!file.name.toLowerCase().endsWith(".pdf") && file.type !== "application/pdf") {
      setError("Invalid format! Please select a PDF document (.pdf).");
      return;
    }

    // 2. Size validation (Max 10 MB = 10 * 1024 * 1024 bytes)
    const MAX_SIZE_BYTES = 10 * 1024 * 1024;
    if (file.size > MAX_SIZE_BYTES) {
      setError("File is too large! Maximum allowed size is 10 MB.");
      return;
    }

    // Progress simulation
    setUploading(true);
    setProgress(20);
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 80 ? prev : prev + 20));
    }, 200);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("is_default", "true");

    const res = await uploadResume(formData);
    clearInterval(interval);
    setProgress(100);

    setTimeout(() => {
      setUploading(false);
      setProgress(0);

      if (res.success) {
        setSuccessMsg(`Successfully uploaded ${file.name} as primary placement resume!`);
        setTimeout(() => {
          setSuccessMsg(null);
          onSuccess();
        }, 1200);
      } else {
        setError(res.error || "Upload failed. Please check storage configuration.");
      }
    }, 400);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-white border border-stone-200/80 shadow-md space-y-4">
      <div className="space-y-1">
        <h3 className="text-lg font-extrabold text-stone-900 font-serif flex items-center gap-2">
          <Upload className="w-5 h-5 text-[#991b1b]" />
          <span>Upload New PDF Resume</span>
        </h3>
        <p className="text-xs text-stone-500 font-medium">
          Drag & drop your latest ATS-compliant resume or browse your device. PDF format only (Max 10MB).
        </p>
      </div>

      {/* Upload Zone */}
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`p-8 rounded-2xl border-2 border-dashed transition-all text-center cursor-pointer flex flex-col items-center justify-center space-y-3 ${
          dragActive
            ? "border-[#991b1b] bg-rose-50/50 scale-[1.01]"
            : "border-stone-300 bg-[#faf6ef] hover:border-[#991b1b]/60 hover:bg-stone-50"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,application/pdf"
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
        />

        <div className="w-12 h-12 rounded-2xl bg-white text-[#991b1b] border border-stone-200 flex items-center justify-center shadow-2xs">
          {uploading ? (
            <Loader2 className="w-6 h-6 animate-spin" />
          ) : (
            <Upload className="w-6 h-6" />
          )}
        </div>

        <div className="space-y-1 max-w-xs">
          <p className="text-sm font-bold text-stone-900 font-serif">
            {uploading ? "Uploading PDF Resume..." : "Drag & Drop your PDF resume here"}
          </p>
          <p className="text-xs text-stone-500 font-medium">
            or <span className="text-[#991b1b] font-bold underline">browse files</span> from computer
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-stone-600 text-[11px] font-semibold border border-stone-200">
          <span>Supported Format: <strong>PDF</strong></span>
          <span className="text-stone-300">•</span>
          <span>Max Size: <strong>10 MB</strong></span>
        </div>
      </div>

      {/* Progress Bar */}
      {uploading && (
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-xs font-bold text-stone-700">
            <span>Uploading...</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
            <div
              className="h-full bg-[#991b1b] transition-all duration-300 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Messages */}
      {error && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {successMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}
    </div>
  );
}
