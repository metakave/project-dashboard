"use client";

import { useTransition } from "react";

interface DeleteButtonProps {
  id: string;
  onDelete: (id: string) => Promise<any>;
  className?: string;
  icon?: string;
}

export function DeleteButton({ id, onDelete, className = "", icon = "delete" }: DeleteButtonProps) {
  const [isPending, startTransition] = useTransition();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (window.confirm("Are you sure you want to delete this entity? This action cannot be undone.")) {
      startTransition(async () => {
        await onDelete(id);
      });
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={isPending}
      className={`p-2 rounded-lg transition-all duration-300 flex items-center justify-center ${
        isPending 
          ? "bg-slate-800 text-slate-500 cursor-not-allowed" 
          : "text-slate-500 hover:text-red-500 hover:bg-red-500/10 active:scale-95"
      } ${className}`}
      title="Delete"
    >
      <span className={`material-symbols-outlined text-lg ${isPending ? "animate-pulse" : ""}`}>
        {isPending ? "progress_activity" : icon}
      </span>
    </button>
  );
}
