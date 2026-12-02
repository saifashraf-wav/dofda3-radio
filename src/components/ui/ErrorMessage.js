"use client";

import { AlertCircle } from "lucide-react";

export default function ErrorMessage({ message, onRetry }) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className="flex flex-wrap items-center gap-3 rounded-xl border border-red-500/30 bg-surface p-4"
    >
      <AlertCircle size={20} className="shrink-0 text-red-500" />

      <p className="min-w-0 flex-1 text-sm text-foreground">{message}</p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-lg bg-green-normal px-3 py-2 text-sm font-medium text-white"
        >
          Retry
        </button>
      )}
    </div>
  );
}
