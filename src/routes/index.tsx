import { createFileRoute, ClientOnly } from "@tanstack/react-router";
import { useState } from "react";
import { Space } from "@/components/Space";
import { profile, projects } from "@/content/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${profile.name} — ${profile.role}` },
      { name: "description", content: profile.tagline },
      { property: "og:title", content: `${profile.name} — ${profile.role}` },
      { property: "og:description", content: profile.tagline },
    ],
  }),
  component: Index,
});

function Index() {
  const [sel, setSel] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const p = sel !== null ? projects[sel] : undefined;
  return (
    <main className="dark min-h-screen bg-background text-foreground">
      <section className="relative h-screen overflow-hidden bg-[radial-gradient(ellipse_at_center,var(--glow),transparent_70%)]">
        <ClientOnly fallback={null}>
          <Space onSelect={setSel} onHover={setHover} />
        </ClientOnly>
        <header className="pointer-events-none relative z-10 p-6 sm:p-10">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">// {profile.role}</p>
          <h1 className="mt-3 font-display text-5xl font-bold leading-none sm:text-7xl">{profile.name}</h1>
          <p className="mt-4 max-w-md text-muted-foreground">{profile.tagline}</p>
        </header>
        <div className="pointer-events-none absolute bottom-6 left-6 z-10 font-mono text-xs text-muted-foreground sm:left-10">
          {hover !== null ? `▸ ${projects[hover]?.title ?? ""} — click to open` : "Move your mouse · click a planet to explore a project"}
        </div>
        <a href="#about" className="absolute bottom-6 right-6 z-10 font-mono text-xs text-primary sm:right-10">scroll ↓</a>
        {p && (
          <div className="absolute right-4 top-1/2 z-20 w-[min(22rem,calc(100%-2rem))] -translate-y-1/2 rounded-2xl border border-border bg-card/80 p-6 backdrop-blur-md sm:right-10">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-muted-foreground">{p.year}</span>
              <button onClick={() => setSel(null)} className="font-mono text-xs text-muted-foreground hover:text-foreground">close ✕</button>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold" style={{ color: p.color }}>{p.title}</h2>
            <p className="mt-3 text-sm text-muted-foreground">{p.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.tags.map((t) => <span key={t} className="rounded-full bg-secondary px-2 py-0.5 font-mono text-xs">{t}</span>)}
            </div>
          </div>
        )}
      </section>
      <section id="about" className="mx-auto grid max-w-5xl gap-12 px-6 py-24 sm:grid-cols-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">// about</p>
          <p className="mt-4 text-lg leading-relaxed">{profile.about}</p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">// toolkit</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {profile.skills.map((s) => <span key={s} className="rounded-lg border border-border px-3 py-1.5 font-mono text-sm">{s}</span>)}
          </div>
        </div>
      </section>
      <footer className="mx-auto max-w-5xl border-t border-border px-6 py-16">
        <h2 className="font-display text-4xl font-bold sm:text-6xl">Let's build something.</h2>
        <div className="mt-6 flex flex-wrap gap-6 font-mono text-sm">
          <a href={`mailto:${profile.email}`} className="text-primary hover:underline">{profile.email}</a>
          {profile.links.map((l) => <a key={l.label} href={l.url} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground">{l.label} ↗</a>)}
        </div>
      </footer>
    </main>
  );
}
