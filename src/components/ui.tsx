import React, { useEffect } from "react";
import { Loader2, X } from "lucide-react";

export const PageHeader = ({
  title,
  subtitle,
  actions,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}) => (
  <div className="flex items-start justify-between gap-4 flex-wrap mb-6">
    <div>
      <h1 className="font-display text-2xl font-bold text-stone-900">{title}</h1>
      {subtitle && <p className="text-stone-500 text-sm mt-1">{subtitle}</p>}
    </div>
    {actions && <div className="flex items-center gap-2 flex-wrap">{actions}</div>}
  </div>
);

export const Card = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={`bg-white rounded-xl border border-stone-200 shadow-sm ${className}`}>
    {children}
  </div>
);

export const StatCard = ({
  label,
  value,
  sub,
  icon,
  accent = "stone",
}: {
  label: string;
  value: React.ReactNode;
  sub?: React.ReactNode;
  icon: React.ReactNode;
  accent?: "red" | "amber" | "green" | "blue" | "stone";
}) => {
  const accentClasses: Record<string, string> = {
    red: "bg-red-50 text-red-600",
    amber: "bg-amber-50 text-amber-600",
    green: "bg-green-50 text-green-600",
    blue: "bg-blue-50 text-blue-600",
    stone: "bg-stone-100 text-stone-600",
  };
  return (
    <Card className="p-5">
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${accentClasses[accent]}`}>
        {icon}
      </div>
      <p className="text-xl font-bold text-stone-900 leading-tight">{value}</p>
      <p className="text-xs text-stone-500 mt-1">{label}</p>
      {sub != null && <p className="text-[11px] text-stone-400 mt-2">{sub}</p>}
    </Card>
  );
};

export const Badge = ({
  children,
  tone = "stone",
}: {
  children: React.ReactNode;
  tone?: "stone" | "green" | "amber" | "blue" | "red";
}) => {
  const tones: Record<string, string> = {
    stone: "bg-stone-100 text-stone-600",
    green: "bg-green-100 text-green-700",
    amber: "bg-amber-100 text-amber-700",
    blue: "bg-blue-100 text-blue-700",
    red: "bg-red-100 text-red-700",
  };
  return (
    <span className={`inline-flex items-center text-[11px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${tones[tone]}`}>
      {children}
    </span>
  );
};

export const EmptyState = ({ text }: { text: string }) => (
  <div className="py-14 text-center text-stone-400 text-sm">{text}</div>
);

export const Spinner = () => (
  <div className="flex items-center justify-center py-20">
    <Loader2 className="w-6 h-6 text-stone-400 animate-spin" />
  </div>
);

export const Drawer = ({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div onMouseDown={onClose} className="fixed inset-0 bg-stone-900/50 z-50">
      <div
        onMouseDown={(e) => e.stopPropagation()}
        className="absolute top-0 right-0 bottom-0 w-full max-w-md bg-white border-l-4 border-amber-500 shadow-2xl flex flex-col"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-100 shrink-0">
          <h2 className="font-display text-base font-bold text-stone-900">{title}</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-lg text-stone-400 hover:bg-stone-100 hover:text-stone-600 transition-colors"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5 space-y-4">{children}</div>
      </div>
    </div>
  );
};

export const DetailRow = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div>
    <p className="text-[10px] font-semibold text-stone-400 uppercase tracking-wide mb-1">{label}</p>
    <p className="text-sm text-stone-800 font-medium break-words">{value}</p>
  </div>
);
