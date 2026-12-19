import { useState } from "react";
import { AlertTriangle, ArrowDown, ArrowRight, Crosshair, Handshake, Lightbulb, Scale, Search, Sparkles, Users } from "lucide-react";

const types = [
  { name: "Interpersonales", text: "entre profesionales, pacientes o familiares", icon: Users, color: "var(--teal-soft)" },
  { name: "Intrapersonales", text: "dentro de la persona: dilema entre responsabilidad y valores", icon: Crosshair, color: "var(--amber-soft)" },
  { name: "Organizativos", text: "estructura de la institución y recursos limitados", icon: Lightbulb, color: "var(--blue-soft)" },
  { name: "Jurídicos", text: "derivados de reclamaciones legales · demanda por negligencia", icon: Scale, color: "var(--rose-soft)" },
];

const causes = ["Falta de comunicación", "Expectativas no cumplidas", "Errores", "Recursos limitados", "Diferencias culturales o personales"];

const techniques = [
  { letter: "N", name: "Negociación", text: "Diálogo directo entre las partes, sin tercero.", who: "Deciden las partes", level: 1 },
  { letter: "F", name: "Facilitación", text: "Un facilitador neutral guía el diálogo; no decide.", who: "Guía, no decide", level: 2 },
  { letter: "M", name: "Mediación", text: "Proceso voluntario: el mediador ayuda a buscar una solución mutuamente beneficiosa; no impone.", who: "Ayuda, no impone", level: 3 },
  { letter: "C", name: "Conciliación", text: "El conciliador propone soluciones.", who: "Propone soluciones", level: 4 },
  { letter: "I", name: "Indagación", text: "Experto o comité investiga los hechos y propone soluciones basadas en datos.", who: "Investiga y propone", level: 4 },
  { letter: "A", name: "Arbitraje", text: "Un árbitro neutral toma una decisión vinculante.", who: "Decide el tercero", level: 5 },
];

const mnemonic = [
  { letter: "A", name: "Arbitraje" },
  { letter: "F", name: "Facilitación" },
  { letter: "M", name: "Mediación" },
  { letter: "I", name: "Indagación" },
  { letter: "N", name: "Negociación" },
  { letter: "C", name: "Conciliación" },
];

export default function App() {
  const [selected, setSelected] = useState("M");
  const [selectedType, setSelectedType] = useState("Interpersonales");
  const active = techniques.find((t) => t.letter === selected) ?? techniques[2];
  const activeType = types.find((t) => t.name === selectedType) ?? types[0];
  const [showSentences, setShowSentences] = useState(false);

  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)", minHeight: "100vh", background: "var(--paper)" }} className="overflow-x-clip">
      <main className="mx-auto max-w-[1280px] px-3 pb-8 pt-3 sm:px-6 sm:pt-5">
        <header className="flex flex-wrap items-end justify-between gap-3 border-b-[3px] border-[var(--ink)] pb-3">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[var(--teal)]">UF4 · Reclamaciones y calidad · Ficha 22 de 30</p>
            <h1 className="font-display mt-1 text-[clamp(2rem,6vw,4.2rem)] font-black leading-[0.92] tracking-[-0.04em]">Conflictos y técnicas<br className="hidden sm:block" /> para afrontarlos</h1>
          </div>
          <p className="max-w-[230px] text-right text-xs font-bold leading-tight text-[var(--muted)]">1 min de lectura<br />Lee cada flecha como una frase.</p>
        </header>

        {/* MAP LEGEND */}
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-extrabold uppercase tracking-wide">
          <span className="flex items-center gap-2"><span className="inline-block h-3 w-3 rounded-full border-2 border-[var(--ink)] bg-white" /> Concepto</span>
          <span className="flex items-center gap-2"><span className="inline-block h-[2px] w-6 bg-[var(--ink)]" /> Palabra de enlace</span>
          <span className="flex items-center gap-2"><span className="rounded-full border border-[var(--ink)] bg-[var(--amber)] px-2 py-0.5 normal-case tracking-normal">pulsa un nodo</span> para ver su proposición</span>
        </div>

        {/* PURE CONCEPT MAP */}
        <section aria-label="Mapa de conceptos" className="mt-4">
          <div className="grid items-start gap-3 lg:grid-cols-[1.05fr_1.45fr_1.35fr] lg:gap-4">

            {/* LEFT BRANCH — TYPES */}
            <div className="flex flex-col">
              <div className="flex items-center justify-center gap-2 py-1"><span className="link-label">se clasifica en</span><ArrowDown className="h-4 w-4" /></div>
              <div className="node rounded-[22px] bg-[var(--teal)] p-3 text-center text-white">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em]">4 tipos</p>
                <h2 className="font-display text-2xl font-black leading-none">Tipos de conflicto</h2>
              </div>
              <div className="mx-auto h-4 w-[2px] bg-[var(--ink)]" />
              <div className="grid gap-2">
                {types.map((t) => (
                  <button key={t.name} onClick={() => setSelectedType(t.name)} aria-pressed={selectedType === t.name} className={`node flex items-start gap-3 rounded-2xl p-3 text-left ${selectedType === t.name ? "bg-[var(--ink)] text-white" : ""}`} style={selectedType === t.name ? undefined : { background: t.color }}>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-[var(--ink)] bg-white text-[var(--ink)]"><t.icon className="h-5 w-5" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="font-display block text-lg font-black leading-tight">{t.name}</span>
                      <span className="mt-0.5 block text-[13px] font-semibold leading-snug [overflow-wrap:anywhere]"><span className="font-black">es →</span> {t.text}</span>
                    </span>
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0" />
                  </button>
                ))}
              </div>
              <div className="relative mt-3 pl-4">
                <span className="absolute left-0 top-0 h-full w-[2px] bg-[var(--ink)]" />
                <p className="text-[13px] font-bold leading-snug [overflow-wrap:anywhere]"><span className="font-black">{activeType.name}</span> <span className="link-label mx-1">es</span> {activeType.text}.</p>
              </div>
              <aside className="mt-3 flex gap-2 rounded-2xl border-2 border-dashed border-[var(--rose)] bg-[var(--rose-soft)] p-3">
                <AlertTriangle className="h-5 w-5 shrink-0 text-[var(--rose)]" /><p className="text-[13px] font-bold leading-snug"><span className="font-black">OJO ·</span> «De información» o «de valores» <span className="underline decoration-2">NO son tipos</span>.</p>
              </aside>
            </div>

            {/* CENTER — CORE + CAUSES */}
            <div className="flex flex-col items-center">
              <div className="node relative w-full overflow-hidden rounded-[28px] bg-[var(--ink)] p-4 text-center text-white sm:p-5">
                <div className="absolute right-3 top-3 rounded-full bg-[var(--amber)] px-2 py-1 text-[10px] font-black text-black">NODO CENTRAL</div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-[var(--amber)]">El conflicto</p>
                <p className="font-display mt-1 text-[clamp(1.9rem,5vw,3.4rem)] font-black leading-[0.9]">Conflicto<br />en el ámbito<br />sanitario</p>
                <p className="mx-auto mt-3 max-w-[420px] text-[13px] font-medium leading-snug text-white/80">Se clasifica por su tipo, se origina por una causa y se resuelve con una técnica.</p>
                <div className="mt-4 grid grid-cols-3 gap-2 text-[11px] font-extrabold uppercase tracking-wide"><span className="rounded-full bg-white/10 py-2">← Se clasifica</span><span className="rounded-full bg-white/10 py-2">↓ Se origina</span><span className="rounded-full bg-white/10 py-2">Se resuelve →</span></div>
              </div>

              <div className="flex items-center gap-2 py-2"><span className="link-label">se origina por</span><ArrowDown className="h-4 w-4" /></div>
              <div className="node w-full rounded-[24px] p-4">
                <div className="flex items-center justify-between gap-2"><h2 className="font-display text-2xl font-black">Causas habituales</h2><span className="rounded-full bg-[var(--amber)] px-2 py-1 text-xs font-black">5</span></div>
                <div className="mt-3 flex flex-col gap-2">
                  {causes.map((c, i) => (
                    <div key={c} className="flex items-center gap-2">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-[var(--ink)] bg-[var(--amber)] text-[11px] font-black">{i + 1}</span>
                      <span className="h-[2px] w-4 shrink-0 bg-[var(--ink)]" aria-hidden="true" />
                      <span className="rounded-full border-2 border-[var(--ink)] bg-[var(--amber-soft)] px-3 py-2 text-[13px] font-bold leading-snug [overflow-wrap:anywhere]">{c}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 border-t border-dashed border-[var(--ink)] pt-3 text-sm font-semibold leading-snug">Un mismo conflicto <b>puede tener</b> más de una causa. Primero identifica la causa; después, la técnica.</p>
              </div>

              <button onClick={() => setShowSentences(!showSentences)} className="mt-3 w-full rounded-full border-2 border-[var(--ink)] bg-white px-4 py-3 text-sm font-extrabold shadow-[3px_3px_0_var(--ink)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none">
                {showSentences ? "Ocultar frases para repasar" : "Leer el mapa como frases →"}
              </button>
              {showSentences && (
                <div className="mt-3 w-full space-y-2 rounded-2xl bg-white p-3 text-sm font-semibold leading-snug">
                  <p>· Un conflicto <b>intrapersonal</b> ocurre dentro de la persona.</p>
                  <p>· Un conflicto <b>organizativo</b> nace de la estructura o de recursos limitados.</p>
                  <p>· La <b>negociación</b> es diálogo directo, sin tercero.</p>
                  <p>· La <b>mediación</b> no impone: ayuda a buscar una solución mutuamente beneficiosa.</p>
                  <p>· El <b>arbitraje</b> termina con una decisión vinculante.</p>
                </div>
              )}
            </div>

            {/* RIGHT BRANCH — TECHNIQUES AS A CHAIN */}
            <div className="flex flex-col">
              <div className="flex items-center justify-center gap-2 py-1"><span className="link-label">se resuelve con</span><ArrowDown className="h-4 w-4" /></div>
              <div className="node rounded-[22px] bg-[var(--amber)] p-3 text-center">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em]">6 técnicas</p>
                <h2 className="font-display text-2xl font-black leading-none">Técnicas para afrontarlo</h2>
                <p className="mt-1 text-[11px] font-extrabold uppercase tracking-wide">de menos a más intervención del tercero</p>
              </div>
              <div className="mx-auto h-4 w-[2px] bg-[var(--ink)]" />
              <div className="grid gap-1">
                {techniques.map((t, idx) => (
                  <div key={t.letter}>
                    <button onClick={() => setSelected(t.letter)} aria-pressed={selected === t.letter} className={`node flex w-full items-center gap-3 rounded-2xl p-2.5 text-left ${selected === t.letter ? "bg-[var(--ink)] text-white" : "bg-white"}`}>
                      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-[var(--ink)] font-display text-xl font-black ${selected === t.letter ? "bg-[var(--amber)] text-black" : "bg-[var(--amber-soft)]"}`}>{t.letter}</span>
                      <span className="min-w-0 flex-1"><span className="font-display block text-[17px] font-black leading-none">{t.name}</span><span className="mt-1 block text-xs font-bold opacity-80">{t.who}</span></span>
                      <span className="hidden text-[10px] font-black uppercase sm:block">Nivel {t.level}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </button>
                    {idx < techniques.length - 1 && (
                      <div className="flex items-center justify-center gap-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-[var(--muted)]"><span className="h-3 w-[2px] bg-[var(--ink)]" /> más intervención <span className="h-3 w-[2px] bg-[var(--ink)]" /></div>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-3 rounded-2xl border-2 border-[var(--ink)] bg-white p-3">
                <p className="text-[11px] font-black uppercase tracking-widest text-[var(--teal)]">Seleccionada · {active.letter} — {active.name}</p>
                <p className="mt-1 text-[15px] font-bold leading-snug [overflow-wrap:anywhere]"><span className="font-black">{active.name} — es →</span> {active.text}</p>
                <div className="mt-2 flex items-center gap-1" aria-label={`Intervención del tercero, nivel ${active.level} de 5`}><span className="text-xs font-bold">Menos tercero</span><div className="mx-1 flex flex-1 gap-1">{[1,2,3,4,5].map(n => <span key={n} className={`h-2 flex-1 rounded-full ${n <= active.level ? "bg-[var(--teal)]" : "bg-gray-200"}`} />)}</div><span className="text-xs font-bold">Más tercero</span></div>
              </div>
            </div>
          </div>
        </section>

        {/* MNEMONIC AS A MAP BRANCH */}
        <section aria-label="Truco para recordar" className="mt-5 overflow-hidden rounded-[26px] border-[3px] border-[var(--ink)] bg-[var(--surface)] shadow-[6px_6px_0_var(--ink)]">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
            <div className="bg-[var(--teal)] p-4 text-white sm:p-5">
              <div className="flex items-center gap-2"><Sparkles className="h-5 w-5 text-[var(--amber)]" /><p className="text-xs font-black uppercase tracking-[0.18em]">Truco para recordar</p></div>
              <h2 className="font-display mt-2 text-[clamp(2.4rem,7vw,4rem)] font-black leading-[0.85] tracking-[-0.05em]">A–F–M–I–N–C</h2>
              <p className="mt-3 flex items-center gap-2 text-sm font-semibold leading-snug"><span className="link-label">se recuerda con</span> <ArrowRight className="h-4 w-4 shrink-0" /></p>
              <p className="mt-2 text-sm font-semibold leading-snug">Pulsa cada letra: el orden del truco no es el orden de intervención.</p>
              <div className="mt-3 flex items-start gap-2 rounded-xl bg-black/20 p-3"><AlertTriangle className="h-5 w-5 shrink-0 text-[var(--amber)]" /><p className="text-sm font-bold leading-snug">«Concesión» <span className="text-[var(--amber)]">NO es técnica</span>. No la confundas con conciliación.</p></div>
            </div>
            <div className="p-3 sm:p-4">
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {mnemonic.map(t => <button key={t.letter} onClick={() => setSelected(t.letter)} className={`rounded-2xl border-2 p-2 text-center font-display font-black ${selected===t.letter ? "border-[var(--ink)] bg-[var(--amber)] shadow-[3px_3px_0_var(--ink)]" : "border-gray-300 bg-white"}`}><span className="block text-2xl leading-none">{t.letter}</span><span className="mt-1 block font-sans text-[10px] font-extrabold leading-tight">{t.name}</span></button>)}
              </div>
              <p className="mt-3 rounded-xl bg-[var(--teal-soft)] p-3 text-sm font-bold leading-snug"><b>{active.letter} · {active.name}:</b> {active.text}</p>
              <p className="mt-2 flex items-center gap-2 text-xs font-bold text-[var(--muted)]"><Handshake className="h-4 w-4" /> ¿Quién decide? {active.who}.</p>
            </div>
          </div>
        </section>

        {/* DECISION MAP */}
        <section aria-label="Cómo distinguir las técnicas" className="mt-5">
          <div className="flex items-center gap-2"><Search className="h-5 w-5" /><h2 className="font-display text-xl font-black">Distinguir en el examen</h2></div>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            <div className="node rounded-2xl bg-[var(--blue-soft)] p-3"><p className="font-black">¿Hay tercero?</p><p className="mt-1 text-sm font-semibold leading-snug">No → <b>Negociación</b>. Sí → pregunta qué hace ese tercero.</p></div>
            <div className="node rounded-2xl bg-[var(--amber-soft)] p-3"><p className="font-black">¿Decide o solo ayuda?</p><p className="mt-1 text-sm font-semibold leading-snug"><b>Guía / ayuda</b> → facilitación o mediación. <b>Propone</b> → conciliación o indagación.</p></div>
            <div className="node rounded-2xl bg-[var(--rose-soft)] p-3"><p className="font-black">¿Es vinculante?</p><p className="mt-1 text-sm font-semibold leading-snug">Solo <b>arbitraje</b>: el árbitro decide y su decisión obliga.</p></div>
          </div>
        </section>
      </main>
    </div>
  );
}
