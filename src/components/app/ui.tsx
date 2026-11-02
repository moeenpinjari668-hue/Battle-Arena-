import { Link, useRouter } from "@tanstack/react-router";
import { ArrowLeft, Coins, Gift, Home, Menu, Trophy, Info, X } from "lucide-react";
import type { ReactNode } from "react";
import { DISCLAIMER, user, type Tournament } from "@/lib/data";

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand shadow-glow">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-primary-foreground" fill="currentColor"><path d="M12 2 3 6v6c0 5 3.8 9.3 9 10 5.2-.7 9-5 9-10V6l-9-4Zm0 4 2 4h4l-3 3 1 5-4-2.5L8 18l1-5-3-3h4l2-4Z" /></svg>
      </div>
      <div className="leading-none">
        <div className="font-display text-base font-bold tracking-wider">BATTLE<span className="text-brand"> ARENA</span></div>
        <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Esports</div>
      </div>
    </div>
  );
}

export function CoinPill({ amount = user.balance }: { amount?: number }) {
  return (
    <Link to="/wallet" className="flex items-center gap-1.5 rounded-full surface px-3 py-1.5 text-sm font-bold active:scale-95 transition">
      <Coins className="h-4 w-4 text-gold" /> {amount.toLocaleString()}
    </Link>
  );
}

const tabs = [
  { to: "/", label: "Home", icon: Home },
  { to: "/refer", label: "Refer & Earn", icon: Gift },
  { to: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { to: "/menu", label: "Menu", icon: Menu },
] as const;

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-md border-t bg-card/90 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-4">
        {tabs.map(({ to, label, icon: Icon }) => (
          <Link key={to} to={to} activeOptions={{ exact: true }} className="group flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold text-muted-foreground data-[status=active]:text-primary">
            <Icon className="h-5 w-5 transition group-data-[status=active]:drop-shadow-[0_0_8px_var(--primary)]" />
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function Screen({ children, nav = true }: { children: ReactNode; nav?: boolean }) {
  return (
    <div className="app-bg min-h-screen">
      <main className={`mx-auto max-w-md px-4 ${nav ? "pb-28" : "pb-10"} animate-in fade-in duration-300`}>{children}</main>
      {nav && <BottomNav />}
    </div>
  );
}

export function SubHeader({ title, right }: { title: string; right?: ReactNode }) {
  const router = useRouter();
  return (
    <header className="sticky top-0 z-30 -mx-4 mb-4 flex items-center gap-3 bg-background/80 px-4 py-3 backdrop-blur-xl">
      <button aria-label="Back" onClick={() => router.history.back()} className="grid h-9 w-9 place-items-center rounded-xl surface"><ArrowLeft className="h-4 w-4" /></button>
      <h1 className="flex-1 text-lg font-bold">{title}</h1>
      {right}
    </header>
  );
}

export function Disclaimer() {
  return (
    <div className="flex gap-2 rounded-xl border border-gold/30 bg-gold/10 p-3 text-xs text-gold">
      <Info className="h-4 w-4 shrink-0" /> <p>{DISCLAIMER}</p>
    </div>
  );
}

export function Banner({ t, tall }: { t: Tournament; tall?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${tall ? "h-48" : "h-28"}`}
      style={{ background: `linear-gradient(135deg, oklch(0.35 0.14 ${t.hue}), oklch(0.18 0.05 ${t.hue + 40}))` }}>
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "repeating-linear-gradient(45deg, transparent 0 14px, oklch(1 0 0 / 6%) 14px 15px)" }} />
      <div className="absolute inset-0 grid place-items-center">
        <span className="rounded-md border border-dashed border-foreground/30 px-2 py-1 text-[10px] uppercase tracking-widest text-foreground/60">Banner placeholder · {t.map}</span>
      </div>
      <span className="absolute left-3 top-3 rounded-md bg-background/70 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur">{t.category}</span>
    </div>
  );
}

export function Modal({ open, onClose, children, title }: { open: boolean; onClose: () => void; children: ReactNode; title: string }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-background/70 backdrop-blur-sm animate-in fade-in sm:items-center" onClick={onClose}>
      <div role="dialog" aria-label={title} className="w-full max-w-md rounded-t-3xl surface bg-card p-5 pb-8 animate-in slide-in-from-bottom-8 duration-300 sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold">{title}</h3>
          <button aria-label="Close" onClick={onClose} className="grid h-8 w-8 place-items-center rounded-lg bg-muted"><X className="h-4 w-4" /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Btn({ variant = "primary", className = "", ...p }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "danger" }) {
  const v = { primary: "bg-brand text-primary-foreground shadow-glow", ghost: "surface text-foreground", danger: "bg-destructive text-destructive-foreground" }[variant];
  return <button {...p} className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition active:scale-[0.97] disabled:opacity-50 ${v} ${className}`} />;
}

export function Stat({ label, value, icon }: { label: string; value: ReactNode; icon?: ReactNode }) {
  return (
    <div className="rounded-xl bg-muted/60 p-2.5">
      <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-muted-foreground">{icon}{label}</div>
      <div className="mt-0.5 font-display text-sm font-bold">{value}</div>
    </div>
  );
}

export function Avatar({ name, size = 40, ring }: { name: string; size?: number; ring?: string }) {
  const hue = [...name].reduce((a, c) => a + c.charCodeAt(0), 0) % 360;
  return (
    <div className={`grid shrink-0 place-items-center rounded-full font-display font-bold ${ring ?? ""}`}
      style={{ width: size, height: size, fontSize: size / 2.6, background: `linear-gradient(135deg, oklch(0.55 0.16 ${hue}), oklch(0.3 0.1 ${hue + 60}))` }}>
      {name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
    </div>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className="space-y-4 rounded-2xl surface p-5 text-sm leading-relaxed text-muted-foreground [&_h2]:text-base [&_h2]:font-bold [&_h2]:text-foreground">{children}</div>;
}
