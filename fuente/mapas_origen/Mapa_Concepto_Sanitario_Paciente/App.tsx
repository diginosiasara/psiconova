import { useState } from "react";
import { ArrowDown, MousePointerClick, BookOpen } from "lucide-react";

type Leaf = {
  id: string;
  label: string;
  link?: string;
  props?: string[];
  detail: string;
};

type Branch = {
  id: string;
  link: string;
  title: string;
  intro: string;
  leaves: Leaf[];
};

const branches: Branch[] = [
  {
    id: "modelos",
    link: "se organiza en",
    title: "Modelos de relación",
    intro: "Tres formas de entender el vínculo entre quien cuida y quien es cuidado.",
    leaves: [
      {
        id: "paternalismo",
        label: "Paternalismo",
        link: "es",
        props: ["el profesional «salva»", "relación autoritaria"],
        detail: "El profesional decide y el paciente recibe. La relación es autoritaria: uno salva y el otro obedece.",
      },
      {
        id: "sistemico",
        label: "Sistémico",
        link: "es",
        props: ["conoce al paciente en su familia y cultura"],
        detail: "El paciente no se entiende solo: se le conoce dentro de su familia y de su cultura.",
      },
      {
        id: "centrado",
        label: "Centrado en el paciente",
        link: "es",
        props: ["decisiones consensuadas"],
        detail: "Profesional y paciente acuerdan juntos. La decisión no se impone: se consensúa.",
      },
    ],
  },
  {
    id: "caracteristicas",
    link: "se caracteriza por",
    title: "Características",
    intro: "Cuatro rasgos que marcan esta comunicación.",
    leaves: [
      { id: "asimetria", label: "Asimetría", detail: "No están en igualdad de condiciones: uno sabe, el otro necesita ayuda." },
      { id: "vulnerabilidad", label: "Vulnerabilidad", detail: "El paciente está expuesto: enfermo, preocupado y dependiente del cuidado." },
      { id: "emocionalidad", label: "Emocionalidad", detail: "Hay emociones en juego: miedo, dolor, esperanza o incertidumbre." },
      { id: "mediada", label: "Mediada por la tarea", detail: "La relación se construye mientras se hace algo concreto: cuidar, explorar, tratar." },
    ],
  },
  {
    id: "espera",
    link: "se orienta a",
    title: "Lo que espera el paciente",
    intro: "Lo que el paciente busca en quien le atiende.",
    leaves: [
      { id: "profesionalidad", label: "Profesionalidad", detail: "Hacer bien el trabajo, con rigor y cuidado." },
      { id: "implicacion", label: "Implicación", detail: "Que se note que importa: presencia y compromiso." },
      { id: "accesibilidad", label: "Accesibilidad", detail: "Poder llegar al profesional y ser atendido." },
      { id: "respuesta", label: "Capacidad de respuesta", detail: "Responder a tiempo, sin dejar al paciente esperando." },
      { id: "empatia", label: "Comprensión / empatía", detail: "Sentirse comprendido, no solo escuchado." },
      { id: "cortesia", label: "Cortesía", detail: "Trato amable y respetuoso en cada encuentro." },
      { id: "credibilidad", label: "Credibilidad", detail: "Poder confiar en lo que se dice y se hace." },
    ],
  },
];

function LinkPill({ children, tone = "yellow" }: { children: string; tone?: "yellow" | "orange" }) {
  return (
    <span
      className={`link-pill inline-flex items-center rounded-full border border-[var(--ink)] px-2.5 py-1 text-center leading-none ${
        tone === "orange" ? "bg-[var(--orange-soft)]" : "bg-[var(--yellow-soft)]"
      }`}
    >
      {children}
    </span>
  );
}

function Stem() {
  return (
    <div className="flex flex-col items-center" aria-hidden="true">
      <div className="h-3 w-px bg-[var(--ink)]" />
      <ArrowDown className="h-3.5 w-3.5 text-[var(--ink)]" strokeWidth={2.5} />
    </div>
  );
}

export default function App() {
  const [selected, setSelected] = useState<Leaf | null>(branches[0].leaves[2]);
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);

  const detailTitle = selected?.label ?? selectedBranch?.title ?? "Toca un nodo";
  const detailText =
    selected?.detail ??
    selectedBranch?.intro ??
    "Toca cualquier nodo del mapa para leer su proposición completa.";

  return (
    <div
      data-safe-area-inset-root
      className="min-h-screen bg-[var(--paper)] text-[var(--ink)]"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}
    >
      {/* Header */}
      <header className="mx-auto w-full max-w-6xl px-4 pt-5 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--ink)] pb-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em]">Mapa de conceptos · Ficha 12 de 30</p>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-soft)]">
            <BookOpen className="h-4 w-4" /> 1 min de lectura
          </p>
        </div>
        <div className="py-6 sm:py-8">
          <h1 className="max-w-3xl text-[clamp(2rem,6vw,3.6rem)] font-bold leading-[0.95] tracking-tight [overflow-wrap:anywhere]">
            Comunicación sanitario-paciente
          </h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[var(--ink-soft)] [overflow-wrap:anywhere]">
            Sigue las flechas y lee cada enlace como una frase: la relación <strong className="text-[var(--ink)]">se organiza en</strong> modelos,{" "}
            <strong className="text-[var(--ink)]">se caracteriza por</strong> cuatro rasgos y{" "}
            <strong className="text-[var(--ink)]">se orienta a</strong> lo que espera el paciente.
          </p>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6 lg:px-8">
        {/* MAP */}
        <section aria-label="Mapa de conceptos: Comunicación sanitario-paciente" className="paper-dots rounded-[24px] border-2 border-[var(--ink)] bg-[var(--paper-2)] p-3 sm:p-6 lg:p-8">
          <div className="flex items-center justify-between gap-3 px-1 pb-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em]">Elipse = idea central · Rectángulo = rama · Píldora = concepto</p>
            <p className="hidden items-center gap-1.5 text-xs font-semibold sm:flex">
              <MousePointerClick className="h-4 w-4" /> Toca un nodo
            </p>
          </div>

          {/* Central node */}
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={() => { setSelected(null); setSelectedBranch(null); }}
              className="max-w-full rounded-[999px] border-2 border-[var(--ink)] bg-[var(--teal)] px-6 py-4 text-center text-white node-shadow transition-transform hover:-translate-y-0.5 sm:px-10 sm:py-5"
              aria-label="Idea central: Comunicación sanitario-paciente. Ver inicio."
            >
              <span className="serif block text-[clamp(1.15rem,4vw,1.9rem)] font-bold leading-[1.05] [overflow-wrap:anywhere]">
                Comunicación
                <br />
                sanitario-paciente
              </span>
            </button>
            <div className="mt-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[var(--ink-soft)]">
              <span className="h-px w-6 bg-[var(--ink)]" /> 3 ramas <span className="h-px w-6 bg-[var(--ink)]" />
            </div>
          </div>

          {/* Branches */}
          <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-5">
            {branches.map((branch) => {
              const activeBranch = selectedBranch?.id === branch.id;
              return (
                <div key={branch.id} className="flex min-w-0 flex-col items-center">
                  <Stem />
                  <LinkPill>{branch.link}</LinkPill>
                  <div className="mt-2 flex flex-col items-center">
                    <button
                      type="button"
                      onClick={() => { setSelectedBranch(branch); setSelected(null); }}
                      className={`w-full max-w-[320px] rounded-2xl border-2 border-[var(--ink)] px-4 py-3 text-center text-[15px] font-bold leading-tight node-shadow-sm transition-transform hover:-translate-y-0.5 [overflow-wrap:anywhere] ${
                        activeBranch ? "bg-[var(--ink)] text-white" : "bg-white"
                      }`}
                    >
                      {branch.title}
                    </button>
                  </div>

                  {/* leaves */}
                  <div className="mt-4 flex w-full flex-col items-center gap-4">
                    {branch.id !== "modelos" && <LinkPill tone="orange">incluye</LinkPill>}
                    {branch.leaves.map((leaf) => {
                      const isSel = selected?.id === leaf.id;
                      return (
                        <div key={leaf.id} className="flex w-full max-w-[320px] flex-col items-center">
                          {branch.id === "modelos" && (
                            <>
                              <Stem />
                              <LinkPill tone="orange">incluye</LinkPill>
                            </>
                          )}
                          {branch.id !== "modelos" && <Stem />}
                          <button
                            type="button"
                            onClick={() => { setSelected(leaf); setSelectedBranch(null); }}
                            className={`mt-2 w-full rounded-full border-2 border-[var(--ink)] px-4 py-2.5 text-center text-sm font-bold leading-snug [overflow-wrap:anywhere] ${
                              isSel ? "bg-[var(--yellow)]" : "bg-[var(--teal-soft)]"
                            }`}
                            aria-pressed={isSel}
                          >
                            {leaf.label}
                          </button>

                          {leaf.props && (
                            <div className="flex w-full flex-col items-center">
                              <Stem />
                              <LinkPill>{leaf.link ?? "es"}</LinkPill>
                              <div className="mt-2 flex w-full flex-col items-stretch gap-2">
                                {leaf.props.map((p) => (
                                  <div
                                    key={p}
                                    className={`rounded-2xl border border-dashed border-[var(--ink)] px-3 py-2.5 text-center text-[13px] leading-snug [overflow-wrap:anywhere] ${
                                      isSel ? "bg-[var(--orange-soft)] font-semibold" : "bg-white"
                                    }`}
                                  >
                                    {p}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Reading / detail */}
        <section className="mt-6 grid gap-4 lg:grid-cols-[1.15fr_1fr]">
          <div className="rounded-[20px] border-2 border-[var(--ink)] bg-[var(--ink)] p-5 text-white sm:p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--yellow)]">Ahora mismo estás leyendo</p>
            <h2 className="serif mt-2 text-[clamp(1.4rem,4vw,2rem)] font-bold leading-tight [overflow-wrap:anywhere]">{detailTitle}</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-white/90 [overflow-wrap:anywhere]">{detailText}</p>
            {selected?.props && (
              <div className="mt-4 flex flex-wrap gap-2">
                {selected.props.map((p) => (
                  <span key={p} className="rounded-full bg-white/15 px-3 py-1.5 text-[13px] font-medium [overflow-wrap:anywhere]">{p}</span>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-[20px] border-2 border-[var(--ink)] bg-white p-5 sm:p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em]">Se lee como frases</p>
            <ul className="mt-3 space-y-3 text-[14.5px] leading-relaxed [overflow-wrap:anywhere]">
              <li><strong>La comunicación sanitario-paciente</strong> <em>se organiza en</em> paternalismo, modelo sistémico y modelo centrado en el paciente.</li>
              <li><strong>La comunicación sanitario-paciente</strong> <em>se caracteriza por</em> asimetría, vulnerabilidad, emocionalidad y estar mediada por la tarea.</li>
              <li><strong>La comunicación sanitario-paciente</strong> <em>se orienta a</em> profesionalidad, implicación, accesibilidad, capacidad de respuesta, comprensión/empatía, cortesía y credibilidad.</li>
            </ul>
            <p className="mt-4 border-t border-dashed border-[var(--ink)] pt-3 text-xs font-semibold text-[var(--ink-soft)]">Ficha 12 de 30 · Para repasar: nombra los 3 modelos, los 4 rasgos y las 7 expectativas.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
