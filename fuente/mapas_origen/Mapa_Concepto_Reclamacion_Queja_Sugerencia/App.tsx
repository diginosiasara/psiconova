import { useState } from "react";
import { FileText, Megaphone, Lightbulb, ArrowDown, ArrowRight, Scale, MousePointerClick, GitBranch } from "lucide-react";

type ConceptId = "reclamacion" | "queja" | "sugerencia";
type Focus = "all" | ConceptId;
type Dimension = "all" | "que" | "formalidad" | "origen";

const concepts: Array<{
  id: ConceptId;
  title: string;
  short: string;
  icon: typeof FileText;
  color: string;
  soft: string;
  border: string;
  que: string;
  formalidad: string;
  origen: string;
  tag: string;
}> = [
  {
    id: "reclamacion",
    title: "Reclamación",
    short: "Pide resolver",
    icon: FileText,
    color: "#B42318",
    soft: "var(--red-soft)",
    border: "#B42318",
    que: "Petición formal ante la institución para resolver una situación injusta.",
    formalidad: "Documento oficial. Exige respuesta y plazos.",
    origen: "Error, problema administrativo o derecho vulnerado.",
    tag: "Formal · con plazos",
  },
  {
    id: "queja",
    title: "Queja",
    short: "Expresa malestar",
    icon: Megaphone,
    color: "#9A4A08",
    soft: "var(--amber-soft)",
    border: "#9A4A08",
    que: "Expresión de insatisfacción con la atención o el servicio.",
    formalidad: "Formal o informal. No siempre exige respuesta.",
    origen: "Descontento.",
    tag: "Insatisfacción",
  },
  {
    id: "sugerencia",
    title: "Sugerencia",
    short: "Propone mejorar",
    icon: Lightbulb,
    color: "#027A48",
    soft: "var(--green-soft)",
    border: "#027A48",
    que: "Propuesta o idea de mejora.",
    formalidad: "Voluntaria y constructiva.",
    origen: "Deseo de contribuir. Solo el 5 % de los formularios.",
    tag: "Mejora · 5 %",
  },
];

const dimensions: Array<{ id: Dimension; label: string; hint: string }> = [
  { id: "que", label: "Qué es", hint: "Qué comunica" },
  { id: "formalidad", label: "Formalidad", hint: "¿Exige respuesta?" },
  { id: "origen", label: "Origen", hint: "De dónde nace" },
];

export default function App() {
  const [focus, setFocus] = useState<Focus>("all");
  const [dimension, setDimension] = useState<Dimension>("all");

  const active = (id: ConceptId) => focus === "all" || focus === id;
  const dimActive = (id: Dimension) => dimension === "all" || dimension === id;

  return (
    <div
      data-safe-area-inset-root
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}
      className="min-h-[100dvh] bg-[var(--paper)] text-[var(--ink)] overflow-x-clip"
    >
      <header
        data-safe-area-sticky-top
        style={{ top: "var(--safe-area-inset-top)" }}
        className="sticky z-20 border-b-2 border-[var(--ink)] bg-[var(--paper)]/95 backdrop-blur"
      >
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3 sm:px-6">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[var(--teal)]">UF4 · Reclamaciones y calidad</p>
          <p className="text-[12px] font-semibold text-[var(--muted)]">Ficha 21 de 30 · 1 min de lectura</p>
        </div>
      </header>

      <main className="mx-auto max-w-[1180px] px-4 pb-8 pt-4 sm:px-6 sm:pt-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-0">
            <h1 className="font-display text-[clamp(2.2rem,6vw,4.2rem)] font-black leading-[0.92] tracking-tight [overflow-wrap:anywhere]">
              Reclamación,<br />queja y sugerencia
            </h1>
            <p className="mt-3 max-w-[640px] text-[15px] font-medium leading-snug text-[#3E4A45] [overflow-wrap:anywhere]">
              Tres formas de comunicar, conectadas por una misma pregunta.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full border-2 border-[var(--ink)] bg-[var(--teal)] px-3 py-2 text-[12px] font-bold text-white shadow-[3px_3px_0_var(--ink)]">
            <GitBranch className="h-4 w-4" /> Mapa de conceptos
          </div>
        </div>

        {/* CONTROLS — compact map legend */}
        <section aria-label="Filtrar el mapa" className="mt-5 rounded-2xl border border-[#D9D1BE] bg-white/70 p-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-wide"><MousePointerClick className="h-4 w-4" /> Seguir una rama:</span>
            <div className="flex flex-wrap gap-1.5">
              <button onClick={() => setFocus("all")} className={`rounded-full border-2 px-3 py-1.5 text-[13px] font-bold ${focus === "all" ? "border-[var(--ink)] bg-[var(--ink)] text-white" : "border-[var(--ink)] bg-white"}`}>Las tres</button>
              {concepts.map((c) => (
                <button key={c.id} onClick={() => setFocus(focus === c.id ? "all" : c.id)} className="rounded-full border-2 px-3 py-1.5 text-[13px] font-bold" style={{ borderColor: c.border, backgroundColor: focus === c.id ? c.color : "#fff", color: focus === c.id ? "#fff" : "var(--ink)" }}>
                  {c.title}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-2 border-t border-dashed border-[#D9D1BE] pt-2.5">
            <span className="text-[12px] font-extrabold uppercase tracking-wide">Resaltar enlace:</span>
            <div className="flex flex-wrap gap-1.5">
              <button onClick={() => setDimension("all")} className={`rounded-full border px-3 py-1.5 text-[13px] font-bold ${dimension === "all" ? "bg-[var(--teal)] text-white border-[var(--teal)]" : "bg-white border-[#C9C2B0]"}`}>Todo</button>
              {dimensions.map((d) => (
                <button key={d.id} onClick={() => setDimension(dimension === d.id ? "all" : d.id)} className={`rounded-full border px-3 py-1.5 text-[13px] font-bold ${dimension === d.id ? "bg-[var(--teal)] text-white border-[var(--teal)]" : "bg-white border-[#C9C2B0]"}`}>
                  {d.label} <span className="hidden font-medium opacity-80 sm:inline">· {d.hint}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ── THE MAP ── */}
        <section aria-label="Mapa de conceptos: reclamación, queja y sugerencia" className="mt-6">
          {/* CENTRAL NODE */}
          <div className="relative mx-auto max-w-[760px]">
            <div className="relative rounded-[24px] border-[3px] border-[var(--ink)] bg-[var(--ink)] px-5 py-5 text-center text-white shadow-[6px_6px_0_#164E4A] sm:px-8">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FFD8A8]">Nodo central · Pregunta</p>
              <p className="font-display mt-1 text-[clamp(1.45rem,4.5vw,2.25rem)] font-extrabold leading-[1.05] [overflow-wrap:anywhere]">
                ¿Qué comunica la persona ante la institución?
              </p>
            </div>
            {/* stem down */}
            <div className="mx-auto h-5 w-[3px] bg-[var(--ink)]" aria-hidden="true" />
            <div className="mx-auto -mt-1 w-fit rounded-full border-2 border-[var(--ink)] bg-[var(--teal-soft)] px-3 py-1 text-[12px] font-extrabold">
              se distingue por →
            </div>
          </div>

          {/* CONNECTOR: spine + 3 drops (desktop) / single stem (mobile) */}
          <div className="relative mx-auto max-w-[1040px]" aria-hidden="true">
            <div className="mx-auto h-4 w-[3px] bg-[var(--ink)] md:hidden" />
            <div className="relative hidden h-8 md:block">
              <div className="absolute inset-x-[16.66%] top-0 h-[3px] bg-[var(--ink)]" />
              <div className="absolute left-[16.66%] top-0 h-8 w-[3px] -translate-x-1/2 bg-[var(--ink)]" />
              <div className="absolute left-1/2 top-0 h-8 w-[3px] -translate-x-1/2 bg-[var(--ink)]" />
              <div className="absolute left-[83.33%] top-0 h-8 w-[3px] -translate-x-1/2 bg-[var(--ink)]" />
            </div>
          </div>

          {/* BRANCHES */}
          <div className="mx-auto grid max-w-[1040px] gap-6 sm:gap-4 md:grid-cols-3 md:gap-3">
            {concepts.map((c, idx) => {
              const Icon = c.icon;
              const isActive = active(c.id);
              const nodes = [
                { id: "que" as Dimension, label: "Qué es", text: c.que },
                { id: "formalidad" as Dimension, label: "Formalidad", text: c.formalidad },
                { id: "origen" as Dimension, label: "Origen", text: c.origen },
              ];
              return (
                <div key={c.id} className={`relative transition-all ${isActive ? "opacity-100" : "opacity-35 saturate-0"}`}>
                  {/* mobile connector */}
                  <div className="mx-auto h-4 w-[3px] bg-[var(--ink)] md:hidden" aria-hidden="true" />

                  {/* CONCEPT NODE */}
                  <div className="relative rounded-[20px] border-[3px] bg-white shadow-[4px_4px_0_var(--ink)]" style={{ borderColor: c.border }}>
                    <div className="flex items-start justify-between gap-2 p-4 pb-3" style={{ backgroundColor: c.soft }}>
                      <div className="min-w-0">
                        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em]" style={{ color: c.color }}>{idx + 1} · {c.short}</p>
                        <h2 className="font-display mt-1 text-[clamp(1.5rem,3vw,1.95rem)] font-black leading-none [overflow-wrap:anywhere]">{c.title}</h2>
                      </div>
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-[var(--ink)] bg-white" style={{ color: c.color }}><Icon className="h-5 w-5" /></span>
                    </div>
                    <div className="flex items-center justify-between gap-2 px-4 py-2.5">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--muted)]">3 enlaces ↓</span>
                      <span className="rounded-full px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white" style={{ backgroundColor: c.color }}>{c.tag}</span>
                    </div>
                  </div>

                  {/* stem to leaf nodes */}
                  <div className="mx-auto h-4 w-[3px] bg-[var(--ink)]" aria-hidden="true" />

                  {/* LEAF NODES */}
                  <div className="space-y-2.5">
                    {nodes.map((n) => {
                      const on = dimActive(n.id);
                      return (
                        <div key={n.id} className="relative flex gap-2.5">
                          <div className="flex flex-col items-center pt-1" aria-hidden="true">
                            <span className="h-3 w-3 shrink-0 rounded-full border-2 border-[var(--ink)] bg-white" style={{ backgroundColor: on ? c.color : "#fff" }} />
                            <span className="w-[2px] flex-1 bg-[#D9D1BE]" />
                          </div>
                          <div className={`flex-1 rounded-2xl border-2 p-3 transition-all ${on ? "border-[var(--ink)] bg-[#FFFBEA] shadow-[3px_3px_0_var(--ink)]" : "border-[#E3DDCB] bg-white/70 opacity-55"}`}>
                            <p className="flex items-baseline justify-between gap-2">
                              <span className="text-[11px] font-extrabold uppercase tracking-wider" style={{ color: c.color }}>{n.label}</span>
                              <span className="text-[10px] font-bold text-[var(--muted)]">— {c.title.toLowerCase()}</span>
                            </p>
                            <p className="mt-1 text-[14.5px] font-semibold leading-snug [overflow-wrap:anywhere]">{n.text}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* JOIN → DECISION PATH */}
          <div className="mx-auto mt-7 max-w-[1040px]">
            <div className="flex justify-center" aria-hidden="true"><ArrowDown className="h-6 w-6" /></div>
            <div className="rounded-[20px] border-2 border-[var(--ink)] bg-white p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Scale className="h-5 w-5 text-[var(--teal)]" />
                  <h2 className="font-display text-[19px] font-extrabold leading-tight">Para no confundirlas · sigue la ruta</h2>
                </div>
                <span className="rounded-full bg-[var(--teal-soft)] px-3 py-1 text-[12px] font-bold">Empieza aquí →</span>
              </div>

              {/* Route: 3 decision nodes */}
              <div className="mt-4 flex flex-col items-stretch gap-2 md:flex-row md:items-center">
                <div className="flex-1 rounded-2xl border-2 border-[var(--red)] bg-[var(--red-soft)] p-3 text-center">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--red)]">¿Situación injusta?</p>
                  <p className="mt-1 text-[15px] font-extrabold leading-snug [overflow-wrap:anywhere]">Hay que resolver → <span className="text-[var(--red)]">Reclamación</span></p>
                </div>
                <ArrowRight className="mx-auto h-5 w-5 shrink-0 rotate-90 md:rotate-0" aria-hidden="true" />
                <div className="flex-1 rounded-2xl border-2 border-[var(--amber)] bg-[var(--amber-soft)] p-3 text-center">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--amber)]">¿Solo malestar?</p>
                  <p className="mt-1 text-[15px] font-extrabold leading-snug [overflow-wrap:anywhere]">Sin resolver → <span className="text-[var(--amber)]">Queja</span></p>
                </div>
                <ArrowRight className="mx-auto h-5 w-5 shrink-0 rotate-90 md:rotate-0" aria-hidden="true" />
                <div className="flex-1 rounded-2xl border-2 border-[var(--green)] bg-[var(--green-soft)] p-3 text-center">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--green)]">¿Idea para mejorar?</p>
                  <p className="mt-1 text-[15px] font-extrabold leading-snug [overflow-wrap:anywhere]">Propone → <span className="text-[var(--green)]">Sugerencia</span></p>
                </div>
              </div>

              {/* Formality path */}
              <div className="mt-5 border-t border-dashed border-[#D9D1BE] pt-4">
                <p className="text-[12px] font-extrabold uppercase tracking-wide">Escala de formalidad</p>
                <div className="relative mt-3">
                  <div className="absolute left-0 right-0 top-[9px] h-[4px] rounded-full bg-[#F0E9DA]" aria-hidden="true" />
                  <div className="relative flex justify-between gap-2 text-center">
                    <div className="flex-1">
                      <span className="mx-auto block h-5 w-5 rounded-full border-2 border-white bg-[var(--red)] shadow" />
                      <p className="mt-1.5 text-[12px] font-extrabold leading-tight">Reclamación<br /><span className="font-semibold text-[var(--muted)]">oficial · respuesta + plazos</span></p>
                    </div>
                    <div className="flex-1">
                      <span className="mx-auto block h-5 w-5 rounded-full border-2 border-white bg-[#D07A1A] shadow" />
                      <p className="mt-1.5 text-[12px] font-extrabold leading-tight">Queja<br /><span className="font-semibold text-[var(--muted)]">formal o informal</span></p>
                    </div>
                    <div className="flex-1">
                      <span className="mx-auto block h-5 w-5 rounded-full border-2 border-white bg-[var(--green)] shadow" />
                      <p className="mt-1.5 text-[12px] font-extrabold leading-tight">Sugerencia<br /><span className="font-semibold text-[var(--muted)]">voluntaria</span></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 5% — satellite node */}
          <div className="mx-auto mt-4 grid max-w-[1040px] gap-3 md:grid-cols-[1fr_300px]">
            <div className="rounded-[20px] border-2 border-[var(--ink)] bg-[var(--surface)] p-4 sm:p-5">
              <p className="text-[12px] font-extrabold uppercase tracking-wide text-[var(--teal)]">Cómo leer el mapa</p>
              <p className="mt-2 text-[15px] font-medium leading-snug [overflow-wrap:anywhere]">
                <strong>Centro → rama → enlace.</strong> Cada rama se lee igual: <strong>qué es</strong> + <strong>formalidad</strong> + <strong>origen</strong>. Si un nodo no encaja, cambia de rama.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-full bg-[var(--teal-soft)] px-3 py-1 text-[12px] font-bold">Qué es</span>
                <span className="rounded-full border border-[var(--ink)] px-3 py-1 text-[12px] font-bold">Formalidad</span>
                <span className="rounded-full border border-[var(--ink)] px-3 py-1 text-[12px] font-bold">Origen</span>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[20px] border-2 border-[var(--ink)] bg-[var(--ink)] p-5 text-white">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FFD8A8]">Nodo que se recuerda</p>
              <p className="font-display mt-1 text-[clamp(2.8rem,8vw,4rem)] font-black leading-none">5 %</p>
              <p className="mt-2 text-[15px] font-semibold leading-snug [overflow-wrap:anywhere]">de los formularios son sugerencias.</p>
              <p className="mt-3 border-t border-white/25 pt-3 text-[13px] leading-snug text-white/85 [overflow-wrap:anywhere]">Pocas personas escriben para proponer. La mayoría comunica un problema o un malestar.</p>
            </div>
          </div>
        </section>

        <p className="mt-4 text-center text-[12px] font-semibold text-[var(--muted)]">UF4 · Reclamaciones y calidad — Ficha 21 de 30</p>
      </main>
    </div>
  );
}
