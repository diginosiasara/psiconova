import { useState } from "react";
import { ArrowDown, ArrowRight, Building2, Users, Eye, HeartPulse } from "lucide-react";

type Detail = { id: string; title: string; body: string; tag: string };
const details: Record<string, Detail> = {
  central: { id: "central", title: "Percepción social", tag: "CONCEPTO CENTRAL", body: "La enfermedad y la discapacidad no se viven solo en el cuerpo: se interpretan, se nombran y se afrontan dentro de una sociedad." },
  determinantes: { id: "determinantes", title: "Determinantes sociales · OMS", tag: "DEFINICIÓN", body: "Factores sociales que influyen en la salud. No actúan solos: el contexto y la posición de cada persona modifican su exposición, sus recursos y sus resultados." },
  estructurales: { id: "estructurales", title: "Estructurales · macro", tag: "NIVEL 1", body: "El marco grande que condiciona la salud: el contexto político y el contexto socioeconómico de un país o territorio." },
  intermedios: { id: "intermedios", title: "Intermedios", tag: "NIVEL 2", body: "La posición socioeconómica de cada persona. Es la vía por la que el contexto macro se convierte en desigualdad concreta en salud." },
  politico: { id: "politico", title: "Contexto político", tag: "ESTRUCTURAL", body: "Decisiones, políticas y prioridades públicas que organizan los servicios, la protección y las oportunidades." },
  socioeconomico: { id: "socioeconomico", title: "Contexto socioeconómico", tag: "ESTRUCTURAL", body: "El entorno económico y social amplio: riqueza, empleo, vivienda, entorno y acceso a recursos." },
  clase: { id: "clase", title: "Clase", tag: "POSICIÓN", body: "Posición en la estructura social. Condiciona recursos, redes, entornos y exposición a riesgos." },
  ingresos: { id: "ingresos", title: "Ingresos", tag: "POSICIÓN", body: "Capacidad económica para cubrir vivienda, alimentación, cuidados, tratamientos y hábitos saludables." },
  educacion: { id: "educacion", title: "Educación", tag: "POSICIÓN", body: "Conocimientos y herramientas para entender la información de salud, prevenir y decidir." },
  genero: { id: "genero", title: "Género", tag: "POSICIÓN", body: "Roles, expectativas y desigualdades de género que influyen en el acceso, el cuidado y la exposición." },
  etnia: { id: "etnia", title: "Etnia", tag: "POSICIÓN", body: "Pertenencia étnica y cultural. Puede implicar barreras, discriminación o distintas formas de vivir la salud." },
};

const intermediate = [
  { id: "clase", label: "Clase", icon: "◆" },
  { id: "ingresos", label: "Ingresos", icon: "$" },
  { id: "educacion", label: "Educación", icon: "✎" },
  { id: "genero", label: "Género", icon: "◐" },
  { id: "etnia", label: "Etnia", icon: "◍" },
];

export default function App() {
  const [selected, setSelected] = useState("determinantes");
  const detail = details[selected];

  const pick = (id: string) => setSelected(id);

  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)", minHeight: "100dvh", background: "var(--paper)" }} className="overflow-x-clip">
      <main className="mx-auto w-full max-w-[1060px] px-4 pb-6 pt-3 sm:px-6 sm:pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="mono text-[11px] font-bold tracking-[0.16em] uppercase">Ficha 15 de 30 · 1 min</span>
          <span className="mono text-[11px] tracking-[0.14em] uppercase text-[var(--ink-soft)]">Mapa de ideas · OMS</span>
        </div>

        <h1 className="serif mt-4 max-w-[900px] text-[clamp(2rem,6.2vw,4.2rem)] font-black leading-[0.92] tracking-[-0.04em] [overflow-wrap:anywhere]">
          Percepción social <span className="text-[var(--coral)]">de la enfermedad</span> y la discapacidad
        </h1>

        <div className="mt-5 grid items-start gap-3 lg:grid-cols-[1.15fr_0.85fr]">
          {/* MAP */}
          <section aria-label="Mapa de ideas" className="rounded-[28px] border-2 border-[var(--line)] bg-[#FFFDF7] p-3 shadow-[6px_6px_0_var(--line)] sm:p-5">
            <button onClick={() => pick("central")} className={`node w-full rounded-full border-2 border-[var(--line)] bg-[var(--ink)] px-4 py-4 text-left text-white ${selected === "central" ? "active" : ""}`}>
              <span className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[var(--amber)] text-[var(--ink)]"><Eye size={24} /></span>
                <span>
                  <span className="mono block text-[10px] font-bold tracking-[0.18em] text-[#FFC7B5]">CONCEPTO CENTRAL</span>
                  <span className="serif block text-[clamp(1.25rem,4vw,1.8rem)] font-black leading-none">Percepción social</span>
                </span>
              </span>
            </button>

            <div className="connector" aria-hidden="true" />
            <div className="mx-auto w-fit max-w-full">
              <button onClick={() => pick("determinantes")} className={`node rounded-full border-2 border-[var(--line)] bg-[var(--amber)] px-4 py-2 text-center font-black ${selected === "determinantes" ? "active" : ""}`}>
                <span className="mono block text-[10px] tracking-[0.16em]">SE EXPLICA POR</span>
                Determinantes sociales
              </button>
            </div>
            <div className="connector" aria-hidden="true" />

            <div className="grid gap-3 sm:grid-cols-2">
              <article className="rounded-[22px] border-2 border-[var(--line)] bg-[var(--teal-soft)] p-3">
                <button onClick={() => pick("estructurales")} className={`node w-full rounded-2xl bg-[var(--teal)] px-3 py-3 text-left text-white ${selected === "estructurales" ? "active" : ""}`}>
                  <span className="flex items-center gap-2"><Building2 size={20} /><span className="font-black leading-tight">ESTRUCTURALES</span></span>
                  <span className="mono mt-1 block text-[10px] tracking-[0.16em] text-[#BFE9E0]">MACRO · NIVEL 1</span>
                </button>
                <div className="mt-3 grid gap-2">
                  <button onClick={() => pick("politico")} className={`node rounded-xl border border-[var(--line)] bg-white px-3 py-2 text-left text-sm font-bold ${selected === "politico" ? "active" : ""}`}>Contexto <span className="text-[var(--teal)]">político</span></button>
                  <button onClick={() => pick("socioeconomico")} className={`node rounded-xl border border-[var(--line)] bg-white px-3 py-2 text-left text-sm font-bold ${selected === "socioeconomico" ? "active" : ""}`}>Contexto <span className="text-[var(--teal)]">socioeconómico</span></button>
                </div>
              </article>

              <article className="rounded-[22px] border-2 border-[var(--line)] bg-[var(--coral-soft)] p-3">
                <button onClick={() => pick("intermedios")} className={`node w-full rounded-2xl bg-[var(--coral)] px-3 py-3 text-left text-white ${selected === "intermedios" ? "active" : ""}`}>
                  <span className="flex items-center gap-2"><Users size={20} /><span className="font-black leading-tight">INTERMEDIOS</span></span>
                  <span className="mono mt-1 block text-[10px] tracking-[0.16em] text-[#FFD7C8]">POSICIÓN · NIVEL 2</span>
                </button>
                <p className="mt-3 text-[13px] font-bold leading-tight">Posición socioeconómica:</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {intermediate.map((item) => (
                    <button key={item.id} onClick={() => pick(item.id)} className={`node rounded-full border border-[var(--line)] bg-white px-2.5 py-1.5 text-xs font-black ${selected === item.id ? "active" : ""}`}>
                      <span className="mr-1 text-[var(--coral)]">{item.icon}</span>{item.label}
                    </button>
                  ))}
                </div>
              </article>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border-2 border-[var(--line)] bg-[var(--ink)] text-white">
              <div className="flex flex-col items-stretch justify-between gap-2 px-4 py-3 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <p className="mono text-[10px] font-bold tracking-[0.18em] text-[#FFB59F]">RELACIÓN CLAVE</p>
                  <p className="serif text-xl font-black leading-tight [overflow-wrap:anywhere]">A menor estatus → peor salud</p>
                </div>
                <div className="flex items-center gap-2 text-sm font-bold" aria-hidden="true">
                  <span className="rounded-full bg-white/15 px-2 py-1">↓ estatus</span><ArrowRight size={18} /><span className="rounded-full bg-[var(--coral)] px-2 py-1">↓ salud</span>
                </div>
              </div>
            </div>
          </section>

          {/* DETAIL */}
          <aside className="lg:sticky lg:top-8">
            <div className="rounded-[28px] border-2 border-[var(--line)] bg-white p-4 shadow-[5px_5px_0_var(--amber)] sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="mono text-[11px] font-bold tracking-[0.18em] text-[var(--coral)]">{detail.tag}</span>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--amber-soft)]"><HeartPulse size={20} /></span>
              </div>
              <h2 className="serif mt-3 text-[clamp(1.7rem,5vw,2.5rem)] font-black leading-[0.95] tracking-tight [overflow-wrap:anywhere]">{detail.title}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-soft)]">{detail.body}</p>
              <div className="mt-5 flex items-center gap-2 border-t border-dashed border-gray-300 pt-4 text-xs font-bold text-[var(--ink-soft)]">
                <ArrowDown size={16} /> Toca un nodo del mapa para ver su idea.
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--teal-soft)] px-2 py-3"><p className="serif text-2xl font-black">2</p><p className="text-[11px] font-bold leading-tight">niveles de determinantes</p></div>
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--amber-soft)] px-2 py-3"><p className="serif text-2xl font-black">5</p><p className="text-[11px] font-bold leading-tight">factores de posición</p></div>
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--coral-soft)] px-2 py-3"><p className="serif text-2xl font-black">1</p><p className="text-[11px] font-bold leading-tight">relación que manda</p></div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
