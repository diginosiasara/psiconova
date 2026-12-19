import React from "react";
import { Activity, Brain, HeartPulse, Home, Users, Moon, Sparkles, AlertTriangle, Stethoscope, HandHeart, Sun, Star } from "lucide-react";

type Branch = {
  id: string;
  n: string;
  title: string;
  color: string;
  bg: string;
  border: string;
  icon: React.ReactNode;
  vive: string;
  pautas: string[];
  extra?: React.ReactNode;
  tag?: string;
};

const branches: Branch[] = [
  {
    id: "cronica", n: "01", title: "Crónica", color: "#1D4ED8", bg: "#EFF6FF", border: "#BFDBFE",
    icon: <Activity size={18} strokeWidth={2.4} />,
    vive: "Reajuste de rutinas, roles y expectativas.",
    pautas: ["Informar claro y honesto en el diagnóstico", "Flexibilidad y afrontamiento en el reajuste", "Red de apoyo: familia, cuidador, asociaciones"],
  },
  {
    id: "oncologica", n: "02", title: "Oncológica", color: "#BE185D", bg: "#FFF1F2", border: "#FBCFE8",
    icon: <HeartPulse size={18} strokeWidth={2.4} />,
    vive: "Miedo · Imagen corporal alterada · Fatiga · Pérdida de autonomía · Duelo",
    pautas: ["Más conocimiento de la enfermedad", "Desestigmatizar + esperanza realista", "Afrontamiento y estrés", "Vida saludable", "Grupos de apoyo", "Control del dolor"],
    tag: "PREPARAR PARA EXAMEN",
  },
  {
    id: "geriatrica", n: "03", title: "Geriátrica", color: "#C2410C", bg: "#FFF7ED", border: "#FED7AA",
    icon: <Sun size={18} strokeWidth={2.4} />,
    vive: "Pérdida de funcionalidad · Soledad · Cercanía de la muerte",
    pautas: ["Preservar funcionalidad y dignidad", "Paciencia, tiempos y comunicación clara", "Apoyar al cuidador y combatir la soledad"],
  },
  {
    id: "discapacidad", n: "04", title: "Discapacidad", color: "#15803D", bg: "#F0FDF4", border: "#BBF7D0",
    icon: <Users size={18} strokeWidth={2.4} />,
    vive: "Depende de cuándo aparece, el grado de dependencia y los recursos de afrontamiento.",
    pautas: ["Riesgos: depresión, aislamiento"],
    extra: (
      <div className="mt-2 grid grid-cols-3 gap-1 text-center">
        <div className="rounded-md bg-white px-1 py-1.5"><b className="block text-[11px] leading-tight">Congénita</b><span className="text-[10px] leading-tight block">nacimiento</span></div>
        <div className="rounded-md bg-white px-1 py-1.5"><b className="block text-[11px] leading-tight">Adquirida</b><span className="text-[10px] leading-tight block">0–6 años</span></div>
        <div className="rounded-md bg-white px-1 py-1.5"><b className="block text-[11px] leading-tight">Sobrevenida</b><span className="text-[10px] leading-tight block">&gt;6 años</span></div>
      </div>
    ),
  },
  {
    id: "terminal", n: "05", title: "Terminal", color: "#334155", bg: "#F1F5F9", border: "#CBD5E1",
    icon: <Moon size={18} strokeWidth={2.4} />,
    vive: "Enfermedad avanzada, progresiva, sin respuesta al tratamiento.",
    pautas: ["Cuidados paliativos: aliviar dolor", "Ni acelerar ni retrasar la muerte", "Atender necesidades psicológicas y espirituales", "Apoyar a la familia en el duelo"],
  },
];

function BranchCard({ b }: { b: Branch }) {
  return (
    <article className="relative overflow-hidden rounded-[20px] border-2 bg-white p-3 shadow-[3px_3px_0_rgba(28,25,23,.9)] sm:p-4" style={{ borderColor: b.border }}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white" style={{ background: b.color }}>{b.icon}</span>
          <div>
            <div className="text-[10px] font-black tracking-[0.18em]" style={{ color: b.color }}>COLECTIVO {b.n}</div>
            <h3 className="font-display text-[22px] font-black leading-none tracking-tight">{b.title}</h3>
          </div>
        </div>
        <span className="rounded-full px-2 py-1 text-[10px] font-black" style={{ background: b.bg, color: b.color }}>{b.n}</span>
      </div>

      {b.tag && (
        <div className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-[#BE185D] px-2 py-1 text-[10px] font-black tracking-wide text-white">
          <Star size={11} fill="currentColor" /> {b.tag}
        </div>
      )}

      <p className="mt-2.5 rounded-xl px-2.5 py-2 text-[12.5px] font-semibold leading-snug" style={{ background: b.bg, color: b.color }}>
        <span className="uppercase tracking-wide text-[10px]">Vive · </span>{b.vive}
      </p>

      <ul className="mt-2.5 space-y-1.5">
        {b.pautas.map((p) => (
          <li key={p} className="flex gap-1.5 text-[12.5px] leading-snug text-stone-700">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: b.color }} />
            <span className="[overflow-wrap:anywhere]">{p}</span>
          </li>
        ))}
      </ul>
      {b.extra}
    </article>
  );
}

export default function App() {
  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }} className="min-h-screen w-full overflow-x-clip bg-[var(--paper)] text-[var(--ink)]">
      {/* TOP BAR */}
      <header className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-2 px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-[#1C1917] px-2.5 py-1 text-[11px] font-black tracking-wide text-white">FICHA 3 DE 30</span>
          <span className="rounded-full border border-stone-900/15 bg-white px-2.5 py-1 text-[11px] font-bold">1 min de lectura</span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-stone-500">
          <Brain size={14} /> Salud · Enfermedad · Psicología
        </div>
      </header>

      <main className="mx-auto max-w-[1180px] px-3 pb-6 sm:px-5 sm:pb-8">
        <div className="mt-3 text-center">
          <h1 className="font-display mx-auto max-w-[820px] text-[clamp(32px,6vw,58px)] font-black leading-[0.95] tracking-tight">
            Salud, enfermedad<br className="sm:hidden" /> <span className="text-[var(--teal)]">y cambios</span> psicológicos
          </h1>
          <p className="mx-auto mt-2 max-w-[620px] text-[13px] leading-snug text-stone-600 sm:text-sm">
            Un vistazo: qué es salud, qué vive cada colectivo y qué pautas aplicar.
          </p>
        </div>

        {/* MAP */}
        <section aria-label="Mapa de ideas de salud" className="mt-4">
          {/* Desktop radial-ish grid: 2 branches left, center, 2 right, terminal full below center row */}
          <div className="grid gap-3 lg:grid-cols-[1fr_360px_1fr] lg:gap-4">
            {/* LEFT */}
            <div className="flex flex-col gap-3 lg:pt-2">
              <BranchCard b={branches[0]} />
              <BranchCard b={branches[2]} />
            </div>

            {/* CENTER */}
            <div className="relative order-first lg:order-none">
              <div className="relative overflow-hidden rounded-[26px] bg-[#0F766E] p-4 text-white shadow-[4px_4px_0_#1C1917] sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-[11px] font-black tracking-[0.18em]"><Stethoscope size={14} /> CENTRO</span>
                  <span className="rounded-full bg-white/20 px-2 py-1 text-[10px] font-black">OMS</span>
                </div>
                <h2 className="font-display mt-3 text-[clamp(44px,9vw,72px)] font-black leading-[0.85] tracking-tight">SALUD</h2>
                <p className="mt-3 text-[13px] leading-snug text-teal-50">
                  «Estado de <b>completo bienestar físico, mental y social</b>, y no solo ausencia de afecciones o enfermedades».
                </p>
                <div className="mt-3 rounded-2xl bg-white p-3 text-stone-900">
                  <div className="text-[10px] font-black tracking-[0.16em] text-[#0F766E]">VISIÓN BIOPSICOSOCIAL</div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-[#FEE2E2] px-2 py-1 text-[11px] font-black">🧬 Biológico</span>
                    <span className="rounded-full bg-[#FEF3C7] px-2 py-1 text-[11px] font-black">🧠 Psicológico</span>
                    <span className="rounded-full bg-[#DBEAFE] px-2 py-1 text-[11px] font-black">👥 Social</span>
                  </div>
                  <p className="mt-2 text-[12px] leading-snug text-stone-600">Los tres interactúan. No van por separado.</p>
                </div>
                <div className="mt-3 flex items-start gap-2 rounded-xl bg-[#134E4A] px-3 py-2.5">
                  <AlertTriangle size={16} className="mt-0.5 shrink-0 text-amber-300" />
                  <p className="text-[12px] leading-snug"><b>Crítica:</b> es muy optimista. El bienestar completo es difícil de alcanzar siempre.</p>
                </div>
              </div>

              {/* connector hint */}
              <p className="mt-2 hidden text-center text-[11px] font-bold tracking-wide text-stone-400 lg:block">↓ 5 COLECTIVOS · 5 FORMAS DE INTERVENIR ↓</p>

              {/* Exam box under center on desktop */}
              <div className="mt-3 hidden rounded-[20px] border-2 border-dashed border-[#BE185D] bg-[#FFF1F2] p-3.5 lg:block">
                <div className="flex items-center gap-1.5 text-[11px] font-black tracking-[0.16em] text-[#BE185D]"><Sparkles size={14} /> ¡CAE EN EXAMEN!</div>
                <p className="mt-1.5 text-[13px] font-bold leading-snug">«Elige un colectivo y explica las pautas»</p>
                <p className="mt-1 text-[12px] leading-snug text-stone-600">Ejercicio 34 · Prepara <b>oncológico</b> con todas sus pautas.</p>
              </div>
            </div>

            {/* RIGHT */}
            <div className="flex flex-col gap-3 lg:pt-2">
              <BranchCard b={branches[1]} />
              <BranchCard b={branches[3]} />
            </div>

            {/* TERMINAL spans */}
            <div className="lg:col-span-3 lg:mx-auto lg:w-[min(720px,100%)]">
              <BranchCard b={branches[4]} />
            </div>
          </div>
        </section>

        {/* EXAM - mobile */}
        <section className="mt-3 rounded-[20px] border-2 border-dashed border-[#BE185D] bg-[#FFF1F2] p-4 lg:hidden">
          <div className="flex items-center gap-1.5 text-[11px] font-black tracking-[0.16em] text-[#BE185D]"><Sparkles size={14} /> ¡CAE EN EXAMEN!</div>
          <p className="mt-1.5 text-[15px] font-black leading-snug">«Elige un colectivo y explica las pautas»</p>
          <p className="mt-1 text-[13px] leading-snug text-stone-600">Ejercicio 34 · Prepara <b>oncológico</b> con todas sus pautas.</p>
        </section>

        {/* QUICK MEMORY STRIP */}
        <section className="mt-4 grid gap-2 sm:grid-cols-3">
          <div className="flex items-center gap-2.5 rounded-2xl bg-white p-3 shadow-sm">
            <Home size={20} className="shrink-0 text-[#1D4ED8]" />
            <p className="text-[12px] leading-snug"><b>Crónica + Geriátrica:</b> reajustar y preservar, sin prisas.</p>
          </div>
          <div className="flex items-center gap-2.5 rounded-2xl bg-white p-3 shadow-sm">
            <HandHeart size={20} className="shrink-0 text-[#BE185D]" />
            <p className="text-[12px] leading-snug"><b>Oncológica + Terminal:</b> acompañar, aliviar y apoyar a la familia.</p>
          </div>
          <div className="flex items-center gap-2.5 rounded-2xl bg-white p-3 shadow-sm">
            <Users size={20} className="shrink-0 text-[#15803D]" />
            <p className="text-[12px] leading-snug"><b>Discapacidad:</b> cuándo aparece cambia todo el apoyo.</p>
          </div>
        </section>

        <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-stone-900/10 pt-3 text-[11px] text-stone-500">
          <span>Ficha 3 · Salud, enfermedad y cambios psicológicos</span>
          <span className="font-bold text-stone-700">5 colectivos → 1 idea: intervenir es acompañar + informar + apoyar</span>
        </footer>
      </main>
    </div>
  );
}
