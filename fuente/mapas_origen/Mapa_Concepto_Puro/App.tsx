import { useState } from "react";
import { Shield, Eye, Brain, Zap, ArrowRight } from "lucide-react";
import "./index.css";

type Mech = {
  letter: string;
  name: string;
  what: string;
  example: string;
  color: string;
  tint: string;
};

const LEFT: Mech[] = [
  { letter: "N", name: "Negación", what: "Rechazar asumir la situación.", example: "Pide otra clínica tras un diagnóstico de cáncer.", color: "#E63946", tint: "#FDECEC" },
  { letter: "I", name: "Idealización", what: "Valor sobredimensionado a alguien o algo.", example: "«Un médico prestigioso no se equivoca».", color: "#F4842A", tint: "#FFF0DF" },
  { letter: "P", name: "Proyección", what: "Atribuir a otros las propias sensaciones o miedos.", example: "«Mis hijas temen padecer cáncer».", color: "#0F9A8A", tint: "#E3F6F2" },
  { letter: "I", name: "Introyección", what: "Interiorizar como propio algo externo.", example: "Hijo de fallecido por cáncer de colon que se revisa en exceso.", color: "#6A4C93", tint: "#F0EBF8" },
  { letter: "E", name: "Escisión", what: "Clasificar en bueno / malo, sin matices.", example: "Niño de 5 años: «la enfermera es mala porque me hace daño».", color: "#D9A400", tint: "#FFF7D6" },
];

const RIGHT: Mech[] = [
  { letter: "D", name: "Disociación", what: "Distanciarse de la realidad por un trauma.", example: "Amnesia disociativa tras un evento traumático.", color: "#1370B8", tint: "#E6F1FB" },
  { letter: "R", name: "Represión", what: "Evitar rememorar un recuerdo doloroso.", example: "Evita hablar de la pérdida de un ser querido.", color: "#E83E7A", tint: "#FDEAF2" },
  { letter: "I", name: "Intelectualización", what: "Argumentos científicos o técnicos para justificar el evento.", example: "Médico que justifica un fallecimiento por la gravedad del caso.", color: "#0B9E6E", tint: "#E2F5ED" },
  { letter: "R", name: "Regresión", what: "Volver a defensas ya superadas, de la infancia.", example: "Quiere que su esposa le dé de comer.", color: "#E86A7A", tint: "#FDECEF" },
  { letter: "R", name: "Racionalización", what: "Argumentos racionales que apartan la emoción.", example: "«Todos cometemos errores» ante una negligencia.", color: "#7C3AED", tint: "#F0EAFD" },
];

const ALL = [...LEFT, ...RIGHT];

function Node({ m, side, compact }: { m: Mech; side: "left" | "right"; compact: boolean }) {
  const inner = (
    <article
      className={`flex-1 min-w-0 rounded-2xl border-2 bg-white shadow-[3px_3px_0_var(--ink)] ${compact ? "px-3 py-2.5" : "px-3.5 py-3"}`}
      style={{ borderColor: m.color, backgroundColor: compact ? m.tint : "#fff" }}
    >
      <div className="flex items-center gap-2 min-w-0">
        <span
          className="shrink-0 grid place-items-center rounded-full text-white font-display font-black leading-none"
          style={{ backgroundColor: m.color, width: compact ? 28 : 32, height: compact ? 28 : 32, fontSize: compact ? 15 : 17 }}
          aria-hidden="true"
        >
          {m.letter}
        </span>
        <h3 className="font-display font-black leading-[1.05] [overflow-wrap:anywhere]" style={{ fontSize: compact ? "clamp(15px, 4vw, 18px)" : "clamp(16px, 4vw, 20px)" }}>
          {m.name}
        </h3>
      </div>
      {!compact && (
        <div className="mt-2 space-y-1.5">
          <p className="text-[13px] leading-snug font-medium [overflow-wrap:anywhere]">{m.what}</p>
          <p className="text-[12.5px] leading-snug text-[#4A4A52] [overflow-wrap:anywhere]">
            <span className="font-bold" style={{ color: m.color }}>Ej. </span>
            {m.example}
          </p>
        </div>
      )}
    </article>
  );

  if (side === "left") {
    return (
      <div className="flex items-center gap-0 min-w-0">
        {inner}
        <span className="hidden lg:block w-7 h-[3px] shrink-0" style={{ backgroundColor: m.color }} aria-hidden="true" />
        <span className="hidden lg:block w-2.5 h-2.5 rounded-full shrink-0 -ml-0.5" style={{ backgroundColor: m.color }} aria-hidden="true" />
      </div>
    );
  }
  return (
    <div className="flex items-center gap-0 min-w-0">
      <span className="hidden lg:block w-2.5 h-2.5 rounded-full shrink-0 -mr-0.5" style={{ backgroundColor: m.color }} aria-hidden="true" />
      <span className="hidden lg:block w-7 h-[3px] shrink-0" style={{ backgroundColor: m.color }} aria-hidden="true" />
      {inner}
    </div>
  );
}

export default function App() {
  const [compact, setCompact] = useState(false);

  return (
    <div
      data-safe-area-inset-root
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}
      className="min-h-screen bg-[var(--paper)] text-[var(--ink)] overflow-x-clip"
    >
      <div className="max-w-[1340px] mx-auto px-3 sm:px-6 pb-4">
        {/* Header */}
        <header className="flex flex-wrap items-end justify-between gap-3 pt-3 pb-2">
          <div className="min-w-0">
            <p className="text-[11px] font-extrabold tracking-[0.18em] uppercase">Ficha 5 de 30 · Psicología · 1 min</p>
            <h1 className="font-display font-black leading-[0.95] mt-1 [overflow-wrap:anywhere]" style={{ fontSize: "clamp(34px, 7vw, 64px)" }}>
              Mecanismos<br className="sm:hidden" /> de defensa
            </h1>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-2">
            <div className="flex items-center gap-1.5 bg-white border-2 border-[var(--ink)] rounded-full p-1 shadow-[2px_2px_0_var(--ink)]" role="group" aria-label="Vista del mapa">
              <button
                onClick={() => setCompact(false)}
                aria-pressed={!compact}
                className={`rounded-full px-3 py-1.5 text-[12px] font-extrabold ${!compact ? "bg-[var(--ink)] text-white" : "text-[var(--ink)]"}`}
              >
                Completo
              </button>
              <button
                onClick={() => setCompact(true)}
                aria-pressed={compact}
                className={`rounded-full px-3 py-1.5 text-[12px] font-extrabold ${compact ? "bg-[var(--ink)] text-white" : "text-[var(--ink)]"}`}
              >
                Solo nombres
              </button>
            </div>
            <p className="text-[12px] font-semibold text-[#5B5B62] max-w-[280px] text-left sm:text-right leading-snug">
              {compact ? "Tápate la definición y recita qué es + ejemplo." : "Nombre → qué es → ejemplo. Todo de un vistazo."}
            </p>
          </div>
        </header>

        {/* MAP */}
        <main>
          <div className="lg:grid lg:grid-cols-[1fr_292px_1fr] lg:gap-1 lg:items-center">
            {/* LEFT */}
            <div className={`flex flex-col gap-2.5 order-2 lg:order-1 ${compact ? "sm:grid sm:grid-cols-2 lg:flex lg:flex-col" : ""}`}>
              {LEFT.map((m) => <Node key={m.name} m={m} side="left" compact={compact} />)}
            </div>

            {/* CENTER */}
            <section className="order-1 lg:order-2 mb-3 lg:mb-0 relative">
              <div className="bg-[var(--navy)] text-white rounded-[26px] border-2 border-[var(--ink)] shadow-[5px_5px_0_var(--ink)] px-5 py-5 text-center overflow-hidden">
                <div className="flex justify-center">
                  <span className="w-14 h-14 rounded-full bg-[#FFD23F] grid place-items-center text-[var(--navy)] border-2 border-white/80">
                    <Shield size={30} strokeWidth={2.4} />
                  </span>
                </div>
                <p className="mt-2 text-[10px] font-extrabold tracking-[0.22em] text-[#FFD23F]">CONCEPTO CENTRAL</p>
                <h2 className="font-display font-black leading-[0.95] mt-1 [overflow-wrap:anywhere]" style={{ fontSize: "clamp(26px, 6vw, 34px)" }}>
                  Mecanismos<br />de defensa
                </h2>
                <p className="mt-3 text-[13.5px] leading-snug font-medium text-white/90 [overflow-wrap:anywhere]">
                  Procesos psicológicos <strong>inconscientes</strong> que reducen el conflicto interno o el impacto de eventos dolorosos.
                </p>
                <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                  <span className="bg-white/15 border border-white/25 rounded-full px-2.5 py-1 text-[11px] font-bold">Freud</span>
                  <span className="bg-white/15 border border-white/25 rounded-full px-2.5 py-1 text-[11px] font-bold">10 mecanismos</span>
                  <span className="bg-[#FFD23F] text-[var(--navy)] rounded-full px-2.5 py-1 text-[11px] font-extrabold">No se elige · depende de la personalidad</span>
                </div>
              </div>

              {/* mobile spine hint */}
              <div className="lg:hidden flex items-center justify-center gap-2 mt-2 text-[11px] font-bold text-[#5B5B62]">
                <span className="inline-flex items-center gap-1"><Eye size={14} /> Lee por colores</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1"><Brain size={14} /> 10 ramas</span>
              </div>
            </section>

            {/* RIGHT */}
            <div className={`flex flex-col gap-2.5 order-3 ${compact ? "sm:grid sm:grid-cols-2 lg:flex lg:flex-col" : ""}`}>
              {RIGHT.map((m) => <Node key={m.name} m={m} side="right" compact={compact} />)}
            </div>
          </div>

          {/* TRUCO + EXAMEN */}
          <section className="mt-4 grid lg:grid-cols-[1fr_340px] gap-3 items-stretch">
            <div className="bg-white border-2 border-[var(--ink)] rounded-3xl shadow-[4px_4px_0_var(--ink)] px-4 py-3.5 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display font-black leading-none" style={{ fontSize: "clamp(18px, 5vw, 24px)" }}>
                  Truco para recordar
                </h2>
                <span className="bg-[#FFD23F] border-2 border-[var(--ink)] rounded-full px-2.5 py-1 text-[11px] font-extrabold">EN EL ORDEN DE LA TABLA</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5" aria-label="N I P I E D R I R R">
                {ALL.map((m, i) => (
                  <div key={m.name} className="flex flex-col items-center min-w-[52px] flex-1">
                    <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl grid place-items-center text-white font-display font-black text-[18px] border-2 border-[var(--ink)]" style={{ backgroundColor: m.color }}>
                      {m.letter}
                    </span>
                    <span className="mt-1 text-[9.5px] leading-tight font-bold text-center [overflow-wrap:anywhere]">{m.name}</span>
                    {i < ALL.length - 1 && <span className="hidden" aria-hidden="true">-</span>}
                  </div>
                ))}
              </div>
              <p className="mt-2 text-center font-display font-black tracking-[0.12em] text-[15px] [overflow-wrap:anywhere]">
                N — I — P — I — E — D — R — I — R — R
              </p>
            </div>

            <div className="bg-[#E63946] text-white border-2 border-[var(--ink)] rounded-3xl shadow-[4px_4px_0_var(--ink)] px-4 py-3.5 flex flex-col justify-center">
              <p className="flex items-center gap-2 text-[11px] font-extrabold tracking-[0.18em]"><Zap size={16} /> CAE EN EXAMEN</p>
              <p className="mt-1.5 font-display font-black leading-tight" style={{ fontSize: "clamp(19px, 5vw, 25px)" }}>
                Ejercicio 35
              </p>
              <p className="mt-1 text-[13.5px] leading-snug font-medium [overflow-wrap:anywhere]">
                Define, nombra <strong>TODOS</strong> y explica <strong>tres</strong>.
              </p>
              <p className="mt-2 inline-flex items-center gap-1 text-[12px] font-bold bg-white/15 rounded-full px-2.5 py-1 self-start">
                Repasa con “Solo nombres” <ArrowRight size={14} />
              </p>
            </div>
          </section>

          {/* Confusions footer */}
          <section className="mt-3 bg-[var(--paper-2)] border-2 border-dashed border-[var(--ink)] rounded-2xl px-4 py-3">
            <p className="text-[13px] leading-snug [overflow-wrap:anywhere]">
              <strong>No confundas:</strong> <span className="font-bold text-[#0F9A8A]">Proyección</span> = lo mío lo pongo en otros · <span className="font-bold text-[#6A4C93]">Introyección</span> = lo de fuera lo hago mío · <span className="font-bold text-[#0B9E6E]">Intelectualización</span> = teoría para no sentir · <span className="font-bold text-[#7C3AED]">Racionalización</span> = excusa lógica para no sentir.
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}
