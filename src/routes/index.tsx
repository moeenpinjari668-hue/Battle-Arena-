import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Clock, Crosshair, Search, Trophy, Users, Flame, SlidersHorizontal } from "lucide-react";
import { Banner, CoinPill, Disclaimer, Logo, Screen, Stat } from "@/components/app/ui";
import { categories, tournaments, user, type Tournament } from "@/lib/data";

export const Route = createFileRoute("/")({
head: () => ({
meta: [
{ title: "BATTLE ARENA — Esports Tournaments (Demo)" },
{ name: "description", content: "Browse and join sample Free Fire-style esports tournaments on BATTLE ARENA, a demo app." },
{ property: "og:title", content: "BATTLE ARENA — Esports Tournaments" },
{ property: "og:description", content: "A premium mobile esports tournament demo app." },
],
}),
component: Home,
});

export function TournamentCard({ t }: { t: Tournament }) {
const left = t.slots - t.filled;
return (
<Link to="/tournament/$id" params={{ id: t.id }} className="block overflow-hidden rounded-2xl surface transition active:scale-[0.99]">
<Banner t={t} />
<div className="space-y-3 p-4">
<div className="flex items-start justify-between gap-2">
<div>
<h3 className="font-bold leading-tight">{t.title} {t.category === "BR" && <span className="text-muted-foreground">— {t.map}</span>}</h3>
<p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground"><Clock className="h-3 w-3" /> {t.time} · {t.type}</p>
</div>
<span className="shrink-0 rounded-lg bg-primary/15 px-2 py-1 text-xs font-bold text-primary">{t.fee} coins</span>
</div>
<div className="grid grid-cols-3 gap-2">
<Stat label="Prize" value={${t.prize}} icon={<Trophy className="h-3 w-3" />} />
<Stat label="Per kill" value={t.perKill ? ${t.perKill} : "—"} icon={<Crosshair className="h-3 w-3" />} />
<Stat label="Slots" value={${left}/${t.slots}} icon={<Users className="h-3 w-3" />} />
</div>
<div className="flex items-center gap-3">
<div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted"><div className="h-full bg-brand" style={{ width: ${(t.filled / t.slots) * 100}% }} /></div>
<span className="rounded-xl bg-brand px-4 py-2 text-xs font-bold text-primary-foreground">Join</span>
</div>
</div>
</Link>
);
}

function Home() {
const [cat, setCat] = useState<(typeof categories)[number]>("All");
const [q, setQ] = useState("");
const [sort, setSort] = useState(false);
const list = useMemo(() => {
let l = tournaments.filter((t) => (cat === "All" || t.category === cat) && ${t.title} ${t.map}.toLowerCase().includes(q.toLowerCase()));
if (sort) l = [...l].sort((a, b) => a.fee - b.fee);
return l;
}, [cat, q, sort]);
const featured = tournaments[9]!;

return (
<Screen>
<header className="flex items-center justify-between py-4"><Logo /><CoinPill /></header>
<p className="text-sm text-muted-foreground">Welcome back,</p>
<h1 className="text-2xl font-bold">{user.first} {user.last} 👋</h1>

<Link to="/tournament/$id" params={{ id: featured.id }} className="relative mt-4 block overflow-hidden rounded-3xl shadow-glow">  
    <Banner t={featured} tall />  
    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />  
    <div className="absolute inset-x-0 bottom-0 p-4">  
      <span className="inline-flex items-center gap-1 rounded-full bg-gold/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold"><Flame className="h-3 w-3" /> Featured</span>  
      <h2 className="mt-1 text-xl font-bold">{featured.title} — {featured.map}</h2>  
      <p className="text-xs text-muted-foreground">Prize pool {featured.prize} coins · {featured.time}</p>  
    </div>  
  </Link>  

  <div className="mt-5 flex gap-2">  
    <label className="flex flex-1 items-center gap-2 rounded-xl surface px-3">  
      <Search className="h-4 w-4 text-muted-foreground" />  
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search tournaments or maps" className="w-full bg-transparent py-3 text-sm outline-none" />  
    </label>  
    <button aria-label="Sort by entry fee" onClick={() => setSort(!sort)} className={`grid w-12 place-items-center rounded-xl ${sort ? "bg-brand text-primary-foreground" : "surface"}`}><SlidersHorizontal className="h-4 w-4" /></button>  
  </div>  

  <div className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4">  
    {categories.map((c) => (  
      <button key={c} onClick={() => setCat(c)} className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${cat === c ? "bg-brand text-primary-foreground" : "surface text-muted-foreground"}`}>{c}</button>  
    ))}  
  </div>  

  <div className="mt-5 flex items-baseline justify-between">  
    <h2 className="text-lg font-bold">Upcoming matches</h2>  
    <span className="text-xs text-muted-foreground">{list.length} found{sort && " · lowest fee"}</span>  
  </div>  
  <div className="mt-3 space-y-4">  
    {list.map((t) => <TournamentCard key={t.id} t={t} />)}  
    {!list.length && <p className="py-10 text-center text-sm text-muted-foreground">No tournaments match your search.</p>}  
  </div>  
  <div className="mt-6"><Disclaimer /></div>  
</Screen>

);
}
