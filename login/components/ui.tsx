import { useEffect, type ReactNode } from "react";

const ROLE_COLORS: Record<string, string> = {
  "Super Admin": "bg-violet-500/15 text-violet-600",
  "Finance Admin": "bg-orange-500/15 text-orange-600",
  "HR Admin": "bg-rose-500/15 text-rose-600",
  Viewer: "bg-emerald-500/15 text-emerald-600",
};

export function RoleBadge({ role }: { role: string | null }) {
  const cls = (role && ROLE_COLORS[role]) || "bg-muted/15 text-muted";
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap ${cls}`}>
      {role ?? "—"}
    </span>
  );
}

export function StatusPill({ status }: { status: string }) {
  const active = status === "ACTIVE";
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold ${active ? "bg-emerald-500/15 text-emerald-600" : "bg-surface2 text-muted"}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${active ? "bg-emerald-500" : "bg-muted"}`} />
      {active ? "Active" : "Inactive"}
    </span>
  );
}

export function Code({ children }: { children: ReactNode }) {
  return <span className="jan-code">{children ?? "—"}</span>;
}

export function Card({ children, className = "" }: { children?: ReactNode; className?: string }) {
  return <div className={`bg-surface rounded-xl border border-line shadow-premium ${className}`}>{children}</div>;
}

export function SectionHeading({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div>
        <h1 className="font-display text-[20px] font-semibold text-ink">{title}</h1>
        {subtitle && <p className="text-sm text-muted mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function PrimaryButton({ children, onClick, disabled, type = "button" }: { children: ReactNode; onClick?: () => void; disabled?: boolean; type?: "button" | "submit" }) {
  return (
    <button type={type} onClick={onClick} disabled={disabled} className="inline-flex items-center gap-1.5 bg-accent hover:bg-accent-dark disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold px-3.5 py-2 rounded-lg transition-colors">
      {children}
    </button>
  );
}

export function SecondaryButton({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  return <button onClick={onClick} className="px-3.5 py-2 text-sm font-medium rounded-lg border border-line text-ink/80 hover:bg-surface2">{children}</button>;
}

export function IconAction({ label, danger, onClick }: { label: string; danger?: boolean; onClick?: () => void }) {
  return (
    <button title={label} onClick={onClick} className={`px-2 py-1 rounded-md text-xs font-medium hover:bg-surface2 ${danger ? "text-rose-500" : "text-muted"}`}>
      {label}
    </button>
  );
}

export function TabPills({ tabs, active, onChange }: { tabs: string[]; active: string; onChange: (tab: string) => void }) {
  return (
    <div className="flex items-center gap-1.5 mb-4 flex-wrap">
      {tabs.map((t) => (
        <button key={t} onClick={() => onChange(t)} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${active === t ? "bg-ink text-white" : "bg-surface text-ink/80 border border-line hover:bg-surface2"}`}>
          {t}
        </button>
      ))}
    </div>
  );
}

export function Modal({ title, subtitle, onClose, children, footer, wide }: { title: string; subtitle?: string; onClose: () => void; children: ReactNode; footer?: ReactNode; wide?: boolean }) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-ink/40 backdrop-blur-[2px] flex justify-end z-50" role="dialog" aria-modal="true">
      <div className={`bg-surface h-full ${wide ? "w-[560px]" : "w-[460px]"} shadow-2xl flex flex-col`}>
        <div className="bg-ink text-white px-6 py-5 flex items-start justify-between">
          <div>
            <h2 className="font-display text-[17px] font-semibold">{title}</h2>
            {subtitle && <p className="text-xs text-white/60 mt-1">{subtitle}</p>}
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white text-lg leading-none" aria-label="Close">✕</button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">{children}</div>
        {footer && <div className="px-6 py-4 border-t border-line flex justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );
}

export function Field({ label, hint, required, error, children }: { label: string; hint?: string; required?: boolean; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-ink/80 uppercase tracking-wide">
        {label}{required && <span className="text-rose-500"> *</span>}
      </span>
      <div className="mt-1.5">{children}</div>
      {error ? <span className="text-[11px] text-rose-600 mt-1 block">{error}</span> : hint && <span className="text-[11px] text-muted mt-1 block">{hint}</span>}
    </label>
  );
}

export const inputCls = "w-full px-3 py-2 text-sm rounded-lg border border-line bg-surface text-ink focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent";
export const inputErrorCls = "w-full px-3 py-2 text-sm rounded-lg border border-rose-500/40 bg-rose-500/5 text-ink focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500";
export function fieldInputCls(error?: string): string {
  return error ? inputErrorCls : inputCls;
}

export function LoadingRow({ colSpan, rows = 5 }: { colSpan: number; rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, r) => (
        <tr key={r} className="border-t border-line">
          {Array.from({ length: colSpan }).map((_, c) => (
            <td key={c} className="px-4 py-3.5"><div className="h-3.5 rounded bg-surface2 animate-pulse" style={{ width: `${55 + ((r * 13 + c * 27) % 35)}%` }} /></td>
          ))}
        </tr>
      ))}
    </>
  );
}

export function EmptyRow({ colSpan, message = "No records found." }: { colSpan: number; message?: string }) {
  return <tr><td colSpan={colSpan} className="text-center py-10 text-sm text-muted">{message}</td></tr>;
}
