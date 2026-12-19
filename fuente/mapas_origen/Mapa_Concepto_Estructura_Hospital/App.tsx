import { useState } from "react";
import { ArrowDown, ArrowRight, Building2, CalendarDays, Crown, HeartHandshake, MessageSquare, ShieldCheck, Sparkles, Users } from "lucide-react";

type Organ = {
  id: string;
  art: string;
  title: string;
  short: string;
  preside: string;
  composition: string;
  fn: string;
  detail: string;
  link: string;
  color: string;
  soft: string;
  icon: React.ReactNode;
  chain: { link: string; node: string }[];
};

const ORGANS: Organ[] = [
  {
    id: "direccion",
    art: "Art. 17",
    title: "Comisión de Dirección",
    short: "Dirige",
    preside: "Director gerente",
    composition: "Directores médico, de enfermería y de gestión.",
    fn: "Órgano de dirección",
    detail: "Es el órgano que dirige el hospital. Se reúne cada semana.",
    link: "Recibe la asesoría de la Junta Técnico-Asistencial",
    color: "#0E6660",
    soft: "#DDECE7",
    icon: <Crown size={20} />,
    chain: [
      { link: "preside", node: "Director gerente" },
      { link: "si no hay", node: "Director médico" },
      { link: "la forman", node: "Médico + Enfermería + Gestión" },
      { link: "es", node: "Órgano de dirección" },
      { link: "se reúne", node: "Cada semana" },
    ],
  },
  {
    id: "junta",
    art: "Art. 21",
    title: "Junta Técnico-Asistencial",
    short: "Asesora",
    preside: "Director médico",
    composition: "Presidida por el director médico.",
    fn: "Asesora en lo asistencial",
    detail: "Asesora a la Comisión de Dirección en todo lo asistencial.",
    link: "Asesora → Comisión de Dirección",
    color: "#2B5E9B",
    soft: "#DDE8F5",
    icon: <Users size={20} />,
    chain: [
      { link: "preside", node: "Director médico" },
      { link: "asesora a", node: "Comisión de Dirección" },
      { link: "en", node: "Lo asistencial" },
    ],
  },
  {
    id: "calidad",
    art: "Art. 22",
    title: "Comisión Central de Garantía de la Calidad",
    short: "Calidad",
    preside: "Dirección médica y de enfermería",
    composition: "Directores médico y de enfermería, subdirectores y presidentes de comisiones clínicas.",
    fn: "Calidad asistencial y adecuación tecnológica",
    detail: "Vigila la calidad asistencial y que la tecnología sea adecuada. Asesora a la Dirección Médica.",
    link: "Asesora → Dirección Médica",
    color: "#C47A12",
    soft: "#F7E7C8",
    icon: <ShieldCheck size={20} />,
    chain: [
      { link: "la forman", node: "Directores médico y de enfermería" },
      { link: "+", node: "Subdirectores + Presidentes de comisiones clínicas" },
      { link: "vigila", node: "Calidad asistencial + Adecuación tecnológica" },
      { link: "asesora a", node: "Dirección Médica" },
    ],
  },
  {
    id: "bienestar",
    art: "Art. 23",
    title: "Comisión de Bienestar Social",
    short: "Paciente",
    preside: "Director gerente",
    composition: "Presidida por el director gerente.",
    fn: "Analiza la información del servicio de atención al paciente",
    detail: "Analiza lo que llega del servicio de atención al paciente.",
    link: "Conecta Dirección ↔ atención al paciente",
    color: "#9B3E4D",
    soft: "#F6DEDD",
    icon: <HeartHandshake size={20} />,
    chain: [
      { link: "preside", node: "Director gerente" },
      { link: "analiza", node: "Información del servicio de atención al paciente" },
    ],
  },
];

export default function App() {
  const [selected, setSelected] = useState<Organ>(ORGANS[0]);

  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)", minHeight: "100vh", background: "var(--paper)" }} className="overflow-x-clip">
      <header data-safe-area-sticky-top style={{ top: "var(--safe-area-inset-top)" }} className="sticky z-20 bg-[var(--paper)]/95 backdrop-blur border-b border-[var(--line)]">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[12px] font-bold tracking-[0.14em] uppercase">
            <span className="w-7 h-7 grid place-items-center rounded-full bg-[var(--ink)] text-white"><Building2 size={15} /></span>
            UF4 · Reclamaciones y calidad
          </div>
          <div className="text-[12px] font-bold text-[var(--muted)]">Ficha 27 de 30 · 1 min de lectura</div>
        </div>
      </header>

      <main className="max-w-[1120px] mx-auto px-4 sm:px-6 pb-10">
        <div className="pt-6 sm:pt-9 pb-5 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div className="max-w-[720px]">
            <h1 className="text-[clamp(2.4rem,6vw,4.4rem)]">Estructura<br />del hospital</h1>
            <p className="mt-3 text-[16px] sm:text-[18px] leading-snug text-[var(--muted)] [overflow-wrap:anywhere]">Un centro, <strong className="text-[var(--ink)]">4 órganos</strong>. Sigue cada flecha: la palabra sobre la línea dice cómo se relacionan los conceptos.</p>
          </div>
          <div className="shrink-0 bg-[var(--ink)] text-white rounded-2xl px-4 py-3 flex items-center gap-3">
            <span className="text-[11px] tracking-[0.16em] font-bold uppercase opacity-70">Norma</span>
            <span className="font-bold text-[18px]">RD 521/1987</span>
            <span className="w-px h-8 bg-white/25" />
            <span className="text-[13px] leading-tight opacity-90">Arts. 17 · 21<br />22 · 23</span>
          </div>
        </div>

        {/* PURE CONCEPT MAP */}
        <section aria-label="Mapa de conceptos: estructura del hospital" className="bg-[var(--surface)] border border-[var(--line)] rounded-[24px] overflow-hidden shadow-[0_10px_30px_rgba(24,38,38,0.06)]">
          {/* Central concept */}
          <div className="px-4 sm:px-8 pt-6 sm:pt-8 text-center">
            <div className="inline-flex flex-col items-center max-w-full">
              <div className="bg-[var(--teal)] text-white rounded-[20px] px-5 sm:px-8 py-4 sm:py-5 shadow-lg max-w-full">
                <div className="text-[11px] tracking-[0.18em] font-bold uppercase opacity-80">Concepto central</div>
                <div className="display text-[clamp(1.5rem,4.5vw,2.4rem)] font-black leading-[0.95] mt-1 [overflow-wrap:anywhere]">ESTRUCTURA<br className="sm:hidden" /> DEL HOSPITAL</div>
                <div className="mt-2 inline-flex items-center gap-2 bg-white/15 rounded-full px-3 py-1 text-[13px] font-bold"><Sparkles size={14} /> RD 521/1987</div>
              </div>
              {/* Linking edge */}
              <div className="flex flex-col items-center mt-1" aria-hidden="true">
                <div className="w-[2px] h-3 bg-[var(--ink)]" />
                <span className="bg-[var(--amber-soft)] text-[#6B3F00] text-[12px] font-black px-3 py-1 rounded-full border border-[#E5C98A]">se organiza en</span>
                <div className="w-[2px] h-3 bg-[var(--ink)]" />
                <span className="font-black text-[18px]">4 órganos</span>
                <ArrowDown size={18} className="text-[var(--muted)] mt-1" />
              </div>
            </div>
          </div>

          {/* Branch spine */}
          <div className="px-4 sm:px-8" aria-hidden="true">
            <div className="relative h-6 mx-2 sm:mx-10">
              <div className="absolute left-0 right-0 top-0 h-[2px] bg-[var(--line)] rounded-full" />
              <div className="absolute left-[25%] top-[-4px] w-[10px] h-[10px] rounded-full bg-[var(--ink)] border-2 border-white shadow" />
              <div className="absolute left-[50%] top-[-4px] w-[10px] h-[10px] rounded-full bg-[var(--ink)] border-2 border-white shadow -translate-x-1/2" />
              <div className="absolute left-[75%] top-[-4px] w-[10px] h-[10px] rounded-full bg-[var(--ink)] border-2 border-white shadow" />
              <div className="absolute left-[2%] sm:left-[12%] top-0 w-[2px] h-6 bg-[var(--line)]" />
              <div className="absolute right-[2%] sm:right-[12%] top-0 w-[2px] h-6 bg-[var(--line)]" />
            </div>
          </div>

          {/* Organ nodes — each one is a mini-map */}
          <div className="px-4 sm:px-6 lg:px-8 pb-4 grid sm:grid-cols-2 gap-3 sm:gap-4">
            {ORGANS.map((o, i) => {
              const active = selected.id === o.id;
              return (
                <button
                  key={o.id}
                  onClick={() => setSelected(o)}
                  aria-pressed={active}
                  className={`text-left rounded-[20px] border-2 p-4 sm:p-5 transition-all cursor-pointer ${active ? "shadow-[0_10px_24px_rgba(0,0,0,0.10)] -translate-y-[1px]" : "hover:-translate-y-[1px]"}`}
                  style={{ borderColor: active ? o.color : "var(--line)", background: active ? o.soft : "white" }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="w-9 h-9 rounded-full grid place-items-center text-white shrink-0" style={{ background: o.color }}>{o.icon}</span>
                      <span className="font-black text-[13px] px-2 py-1 rounded-full bg-white border border-[var(--line)]">{o.art}</span>
                      <span className="text-[11px] font-bold uppercase tracking-wide px-2 py-1 rounded-full text-white" style={{ background: o.color }}>{o.short}</span>
                    </div>
                    <span className="text-[28px] leading-none font-black opacity-15 shrink-0" style={{ color: o.color }}>{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h2 className="display text-[clamp(1.25rem,3.2vw,1.65rem)] leading-[1.02] mt-3 [overflow-wrap:anywhere]">{o.title}</h2>

                  {/* Proposition lines: concept —linking word→ concept */}
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] font-black uppercase tracking-wide px-2 py-1 rounded-full bg-white border border-[var(--line)]" style={{ color: o.color }}>preside</span>
                      <ArrowRight size={14} className="shrink-0 text-[var(--muted)]" />
                      <span className="bg-white rounded-full px-3 py-1.5 text-[13px] font-bold leading-tight [overflow-wrap:anywhere] border border-[var(--line)]">{o.preside}</span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] font-black uppercase tracking-wide px-2 py-1 rounded-full bg-white border border-[var(--line)]" style={{ color: o.color }}>la forman</span>
                      <ArrowRight size={14} className="shrink-0 text-[var(--muted)]" />
                      <span className="bg-white rounded-full px-3 py-1.5 text-[13px] font-medium leading-tight [overflow-wrap:anywhere] border border-[var(--line)]">{o.composition}</span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] font-black uppercase tracking-wide px-2 py-1 rounded-full bg-white border border-[var(--line)]" style={{ color: o.color }}>hace</span>
                      <ArrowRight size={14} className="shrink-0 text-[var(--muted)]" />
                      <span className="bg-white rounded-full px-3 py-1.5 text-[13px] font-bold leading-tight [overflow-wrap:anywhere] border border-[var(--line)]">{o.fn}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected chain — read left to right */}
          <div className="mx-4 sm:mx-6 lg:mx-8 mb-5 rounded-[18px] bg-[var(--ink)] text-white p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] tracking-[0.18em] font-bold uppercase opacity-70">Cadena del órgano seleccionado · toca otro para cambiar</p>
              <span className="text-[12px] font-bold px-2 py-1 rounded-full" style={{ background: selected.color }}>{selected.art} · {selected.title}</span>
            </div>
            <p className="text-[13px] leading-snug mt-3 opacity-90 [overflow-wrap:anywhere]">{selected.detail}</p>
            <div className="mt-3 flex flex-wrap items-center gap-y-2" aria-label={`Cadena de conceptos de ${selected.title}`}>
              <span className="bg-white text-[var(--ink)] rounded-full px-3 py-1.5 text-[13px] font-black [overflow-wrap:anywhere]">{selected.title}</span>
              {selected.chain.map((step, idx) => (
                <span key={`${step.link}-${idx}`} className="flex items-center gap-2 flex-wrap">
                  <span className="flex items-center gap-1 mx-1">
                    <span className="text-[11px] font-bold uppercase tracking-wide bg-white/15 rounded-full px-2 py-0.5 whitespace-nowrap">{step.link}</span>
                    <ArrowRight size={14} className="shrink-0 opacity-70" />
                  </span>
                  <span className="bg-white/10 rounded-full px-3 py-1.5 text-[13px] font-bold [overflow-wrap:anywhere]">{step.node}</span>
                </span>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[13px]">
              <span className="bg-white/10 rounded-full px-3 py-1.5">{selected.link}</span>
              {selected.id === "direccion" && <span className="bg-[var(--amber)] text-black rounded-full px-3 py-1.5 font-bold inline-flex items-center gap-1"><CalendarDays size={14} /> Reuniones semanales</span>}
            </div>
          </div>

          {/* Cross-relations as edges */}
          <div className="px-4 sm:px-6 lg:px-8 pb-6">
            <p className="text-[12px] font-bold tracking-[0.14em] uppercase text-[var(--muted)] mb-2">Cómo se conectan entre sí</p>
            <div className="flex flex-col md:flex-row md:items-stretch gap-2">
              <button onClick={() => setSelected(ORGANS[1])} className="flex-1 text-left bg-[#DDE8F5] rounded-2xl p-3 flex items-center gap-2 text-[13px] leading-snug cursor-pointer hover:brightness-95">
                <strong>Junta Técnico-Asistencial</strong><span className="shrink-0 bg-white rounded-full px-2 py-0.5 text-[11px] font-black uppercase">asesora a</span><ArrowRight className="shrink-0" size={16} /><span><strong>Comisión de Dirección</strong> · en lo asistencial</span>
              </button>
              <button onClick={() => setSelected(ORGANS[2])} className="flex-1 text-left bg-[#F7E7C8] rounded-2xl p-3 flex items-center gap-2 text-[13px] leading-snug cursor-pointer hover:brightness-95">
                <strong>Calidad</strong><span className="shrink-0 bg-white rounded-full px-2 py-0.5 text-[11px] font-black uppercase">asesora a</span><ArrowRight className="shrink-0" size={16} /><span><strong>Dirección Médica</strong></span>
              </button>
              <button onClick={() => setSelected(ORGANS[3])} className="flex-1 text-left bg-[#F6DEDD] rounded-2xl p-3 flex items-center gap-2 text-[13px] leading-snug cursor-pointer hover:brightness-95">
                <strong>Bienestar Social</strong><span className="shrink-0 bg-white rounded-full px-2 py-0.5 text-[11px] font-black uppercase">analiza</span><ArrowRight className="shrink-0" size={16} /><span><strong>Atención al paciente</strong></span>
              </button>
            </div>
          </div>
        </section>

        <section className="mt-4 grid md:grid-cols-3 gap-3">
          <div className="bg-white border border-[var(--line)] rounded-[20px] p-4">
            <p className="font-black text-[15px] flex items-center gap-2"><Crown size={17} className="text-[var(--teal)]" /> El gerente preside 2</p>
            <p className="text-[13.5px] text-[var(--muted)] leading-snug mt-1 [overflow-wrap:anywhere]">Comisión de Dirección y Comisión de Bienestar Social. En Dirección, si no hay gerente, preside el director médico.</p>
          </div>
          <div className="bg-white border border-[var(--line)] rounded-[20px] p-4">
            <p className="font-black text-[15px] flex items-center gap-2"><MessageSquare size={17} className="text-[var(--blue)]" /> 2 asesoran</p>
            <p className="text-[13.5px] text-[var(--muted)] leading-snug mt-1 [overflow-wrap:anywhere]">Junta → Comisión de Dirección. Calidad → Dirección Médica. No las confundas: cada una asesora a un órgano distinto.</p>
          </div>
          <div className="bg-white border border-[var(--line)] rounded-[20px] p-4">
            <p className="font-black text-[15px] flex items-center gap-2"><Users size={17} className="text-[var(--amber)]" /> La más amplia</p>
            <p className="text-[13.5px] text-[var(--muted)] leading-snug mt-1 [overflow-wrap:anywhere]">Calidad reúne a directores, subdirectores y presidentes de comisiones clínicas.</p>
          </div>
        </section>

        <p className="mt-5 text-center text-[12px] text-[var(--muted)]">Ficha 27 de 30 · Estructura del hospital · RD 521/1987 · Arts. 17, 21, 22 y 23</p>
      </main>
    </div>
  );
}
