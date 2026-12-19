import { Brain, CloudSun, Eye, UtensilsCrossed, Users, ArrowDown, ArrowRight, AlertTriangle, HeartPulse } from "lucide-react";

const groups = [
  {
    id: "ansiedad",
    n: "01",
    title: "Ansiedad",
    icon: AlertTriangle,
    color: "#ff8a3d",
    soft: "#ffe3cd",
    link: "ES · miedo",
    rasgos: "Miedo y preocupación excesivos, evitación y síntomas físicos",
    tipos: ["Generalizada", "Pánico", "Agorafobia", "Fobia simple", "Fobia social"],
  },
  {
    id: "animo",
    n: "02",
    title: "Estado de ánimo",
    icon: CloudSun,
    color: "#3f8cff",
    soft: "#dbe9ff",
    link: "ES · duración",
    rasgos: "Alteraciones del ánimo por duración, intensidad o frecuencia",
    tipos: ["Depresivos", "Bipolares"],
    detail: "Depresivos: tristeza, anhedonia · mayor: ≥2 semanas\nBipolares: depresión + manía",
  },
  {
    id: "psicoticos",
    n: "03",
    title: "Psicóticos",
    icon: Eye,
    color: "#9b6cff",
    soft: "#ecdefe",
    link: "ES · percepción",
    rasgos: "Distorsión de percepción, pensamiento y emoción",
    tipos: ["Alucinaciones", "Delirios"],
  },
  {
    id: "alimentacion",
    n: "04",
    title: "Alimentación",
    icon: UtensilsCrossed,
    color: "#ff5d7d",
    soft: "#ffdbe2",
    link: "ES · imagen corporal",
    rasgos: "Distorsión de la imagen corporal y conducta alimentaria alterada",
    tipos: ["Anorexia nerviosa", "Bulimia nerviosa"],
    detail: "Bulimia: atracón + purga",
  },
  {
    id: "personalidad",
    n: "05",
    title: "Personalidad",
    icon: Users,
    color: "#25a87c",
    soft: "#cdf2e2",
    link: "ES · rasgo inflexible",
    rasgos: "Rasgos desadaptativos e inflexibles",
    tipos: [],
    clusters: [
      { label: "A · Raros", items: ["Paranoide", "Esquizoide", "Esquizotípico"] },
      { label: "B · Erráticos", items: ["Límite", "Histriónico", "Antisocial", "Narcisista"] },
      { label: "C · Ansiosos", items: ["Dependiente", "Obsesivo-compulsivo", "Pasivo-agresivo", "Evitativo"] },
    ],
  },
];

function Branch({ g, side }: { g: (typeof groups)[number]; side: "left" | "right" }) {
  const Icon = g.icon;
  return (
    <article className="relative flex min-w-0 flex-col overflow-hidden rounded-[26px] border-[3px] border-black bg-white shadow-[5px_5px_0_var(--ink)]">
      {/* connector to the centre on desktop */}
      <span aria-hidden="true" className={`absolute top-1/2 hidden h-[4px] w-[22px] -translate-y-1/2 lg:block ${side === "left" ? "-right-[22px]" : "-left-[22px]"}`} style={{ background: g.color }} />
      <span aria-hidden="true" className={`absolute top-1/2 hidden h-3.5 w-3.5 -translate-y-1/2 rounded-full border-[3px] border-black lg:block ${side === "left" ? "-right-[30px]" : "-left-[30px]"}`} style={{ background: g.color }} />

      <header className="p-3 pb-2 sm:p-4 sm:pb-2" style={{ background: g.soft }}>
        <div className="flex items-start justify-between gap-2">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-black text-white" style={{ background: g.color }}><Icon className="h-6 w-6" /></span>
          <span className="font-display text-[30px] leading-none font-black opacity-25">{g.n}</span>
        </div>
        <h2 className="font-display mt-2 text-[24px] leading-[0.95] font-black [overflow-wrap:anywhere]">{g.title}</h2>
        <p className="mt-1 inline-flex items-center gap-1 rounded-full border-2 border-black bg-white px-2 py-0.5 text-[10px] font-extrabold tracking-[0.12em] uppercase"><span className="h-2 w-2 rounded-full" style={{ background: g.color }} />Rama {g.n} · {g.link}</p>
      </header>

      <div className="p-3 sm:p-4">
        <p className="text-[10px] font-extrabold tracking-[0.16em] uppercase opacity-60">¿Qué lo define?</p>
        <p className="mt-1 text-[15px] leading-snug font-bold [overflow-wrap:anywhere]">{g.rasgos}</p>

        <div className="mt-3 flex items-center gap-2" aria-hidden="true">
          <span className="h-[3px] flex-1 rounded-full" style={{ background: g.color }} />
          <span className="flex items-center gap-1 text-[10px] font-extrabold tracking-[0.14em] uppercase" style={{ color: g.color }}>Incluye <ArrowDown className="h-3.5 w-3.5" /></span>
          <span className="h-[3px] flex-1 rounded-full" style={{ background: g.color }} />
        </div>

        <div className="mt-3">
          <p className="text-[10px] font-extrabold tracking-[0.16em] uppercase opacity-60">Tipos</p>
          {g.tipos.length > 0 ? (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {g.tipos.map((t) => (
                <span key={t} className="rounded-full border-2 border-black px-2.5 py-1 text-[12px] font-extrabold leading-none [overflow-wrap:anywhere]" style={{ background: g.soft }}>{t}</span>
              ))}
            </div>
          ) : null}
          {g.detail ? <p className="mt-2 rounded-xl bg-black/[0.04] p-2 text-[12px] leading-snug font-medium whitespace-pre-line [overflow-wrap:anywhere]">{g.detail}</p> : null}
          {g.clusters ? (
            <div className="mt-1 space-y-2">
              {g.clusters.map((c) => (
                <div key={c.label} className="rounded-xl border-2 border-black/15 bg-[var(--surface)] p-2">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold"><span className="flex h-5 w-5 items-center justify-center rounded-full text-white" style={{ background: g.color }}>{c.label.slice(0, 1)}</span>{c.label}</p>
                  <p className="mt-1 text-[12px] leading-snug font-medium [overflow-wrap:anywhere]">{c.items.join(" · ")}</p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
      <div className="mt-auto h-2.5 w-full" style={{ background: g.color }} />
    </article>
  );
}

export default function App() {
  const left = [groups[0], groups[1]];
  const right = [groups[2], groups[3], groups[4]];
  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)", minHeight: "100vh", background: "var(--paper)" }} className="overflow-x-clip">
      <main className="mx-auto max-w-[1380px] px-3 py-3 sm:px-5 sm:py-5 lg:px-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="rounded-full border-2 border-black bg-white px-3 py-1 text-[11px] font-extrabold tracking-[0.14em] uppercase">Ficha 6 de 30 · 1 min</p>
          <p className="text-[12px] font-bold tracking-wide">5 · TRASTORNOS Y ALTERACIONES DEL COMPORTAMIENTO</p>
        </div>

        {/* MIND MAP */}
        <section aria-label="Mapa mental: cinco grupos de trastornos" className="mt-3">
          <div className="grid items-center gap-3 lg:grid-cols-[1fr_300px_1fr] lg:gap-6">
            {/* LEFT BRANCHES */}
            <div className="order-2 grid gap-3 lg:order-1 lg:gap-5">
              {left.map((g) => <Branch key={g.id} g={g} side="left" />)}
            </div>

            {/* CENTRE */}
            <div className="order-1 lg:order-2">
              <div className="relative rounded-[30px] border-[3px] border-black bg-[var(--ink)] px-4 py-5 text-center text-white shadow-[7px_7px_0_var(--yellow)] sm:px-5 sm:py-6">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--yellow)] text-black sm:h-[76px] sm:w-[76px]"><Brain className="h-9 w-9" strokeWidth={2.2} /></div>
                <h1 className="font-display mt-3 text-[clamp(28px,4.2vw,42px)] leading-[0.92] font-black tracking-tight [overflow-wrap:anywhere]">TRASTORNOS<br />DEL COMPORTAMIENTO</h1>
                <p className="mx-auto mt-3 max-w-[260px] text-[13px] leading-snug font-medium text-white/85">Cada rama se lee igual:</p>
                <p className="mx-auto mt-1 flex flex-wrap items-center justify-center gap-1 text-[12px] font-extrabold"><span className="rounded-full bg-white px-2 py-1 text-black">¿QUÉ LO DEFINE?</span><ArrowRight className="h-4 w-4 text-[var(--yellow)]" /><span className="rounded-full bg-[var(--yellow)] px-2 py-1 text-black">¿QUÉ TIPOS INCLUYE?</span></p>
                <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                  {groups.map((g) => (
                    <span key={g.id} className="rounded-full border border-white/25 px-2 py-1 text-[10px] font-bold"><span className="mr-1 inline-block h-2 w-2 rounded-full align-middle" style={{ background: g.color }} />{g.n} {g.title}</span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-center gap-2 rounded-full bg-white px-3 py-2 text-black"><HeartPulse className="h-4 w-4" /><span className="text-[12px] font-extrabold">5 RAMAS · 1 VISTAZO</span></div>
              </div>
              <p className="mt-2 hidden text-center text-[11px] font-bold tracking-wide text-black/60 lg:block">← 2 RAMAS &nbsp;·&nbsp; CENTRO &nbsp;·&nbsp; 3 RAMAS →</p>
            </div>

            {/* RIGHT BRANCHES */}
            <div className="order-3 grid gap-3 lg:gap-5">
              {right.map((g) => <Branch key={g.id} g={g} side="right" />)}
            </div>
          </div>
        </section>

        {/* Bottom reading key — memory nodes */}
        <footer className="mt-4 grid gap-2 md:grid-cols-3">
          <div className="rounded-2xl border-2 border-black bg-[var(--yellow)] px-4 py-3"><p className="text-[12px] font-extrabold">PARA DISTINGUIR RÁPIDO</p><p className="mt-1 text-[13px] leading-snug font-medium">Ansiedad = miedo · Ánimo = duración e intensidad · Psicóticos = percepción · Alimentación = imagen corporal · Personalidad = rasgo inflexible.</p></div>
          <div className="rounded-2xl border-2 border-black bg-white px-4 py-3"><p className="text-[12px] font-extrabold">DATO CLAVE</p><p className="mt-1 text-[13px] leading-snug font-medium">Depresión mayor: <strong>≥2 semanas</strong> de tristeza y anhedonia. Bipolar: depresión <strong>+ manía</strong>.</p></div>
          <div className="rounded-2xl border-2 border-black bg-[var(--ink)] px-4 py-3 text-white"><p className="text-[12px] font-extrabold">PERSONALIDAD · A-B-C</p><p className="mt-1 text-[13px] leading-snug font-medium">A raros · B erráticos · C ansiosos. El orden A-B-C ordena los 11 tipos.</p></div>
        </footer>
      </main>
    </div>
  );
}
