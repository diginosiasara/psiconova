import { useState } from "react";
import { Mountain, Compass, Eye, HeartHandshake, Brain, RefreshCcw, Target, Route, BookOpen, Check, X, ArrowRight, ArrowDown, Sparkles } from "lucide-react";

const enfoques = [
  { id: "psi", icon: Brain, label: "Psicodinámico", desc: "Historia de vida", color: "var(--blue)", soft: "var(--blue-soft)", tag: "MIRAR ATRÁS" },
  { id: "con", icon: RefreshCcw, label: "Conductista", desc: "Desaprender conductas", color: "#B45309", soft: "var(--amber-soft)", tag: "CAMBIAR" },
  { id: "hum", icon: HeartHandshake, label: "Humanístico", desc: "Confianza en los recursos del paciente", color: "var(--teal)", soft: "var(--teal-soft)", tag: "CONFIAR" },
];

const fases = [
  { n: "1", title: "Clarificación y exploración", desc: "Análisis de los problemas actuales", icon: Eye },
  { n: "2", title: "Metas realistas y nueva comprensión", desc: "Objetivos · Separar el yo profesional del personal", icon: Target },
  { n: "3", title: "Planes de acción", desc: "Ejecutar y avanzar hacia un guion o protocolo adaptable", icon: Route },
];

export default function App() {
  const [activeEnfoque, setActiveEnfoque] = useState("hum");
  const [activeFase, setActiveFase] = useState(1);
  const [answer, setAnswer] = useState<number | null>(null);

  const currentEnfoque = enfoques.find((e) => e.id === activeEnfoque)!;
  const currentFase = fases[activeFase];

  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)", minHeight: "100vh", background: "var(--paper)" }} className="overflow-x-clip">
      {/* TOP */}
      <header className="max-w-[1120px] mx-auto px-4 sm:px-6 pt-4 sm:pt-6 pb-3 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-[var(--ink)] text-white grid place-items-center font-black text-[13px]">17</span>
          <span className="text-[12px] font-bold tracking-[0.14em] uppercase">Ficha 17 de 30 · 1 min de lectura</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-[110px] sm:w-[150px] h-2 rounded-full bg-black/10 overflow-hidden"><div className="h-full bg-[var(--teal)] rounded-full" style={{ width: "56.6%" }} /></div>
          <span className="text-[12px] font-bold">56%</span>
        </div>
      </header>

      <main className="max-w-[1120px] mx-auto px-4 sm:px-6 pb-8">
        <div className="text-center max-w-[760px] mx-auto">
          <p className="text-[11px] font-extrabold tracking-[0.22em] text-[var(--teal)] uppercase mb-2">4 · Orientación y asesoramiento</p>
          <h1 className="display leading-[0.92] font-black tracking-tight text-[clamp(2.6rem,7vw,5.2rem)] [overflow-wrap:anywhere]">Orientación<br />y asesoramiento</h1>
          <p className="mt-3 text-[15px] sm:text-[17px] leading-snug font-medium text-[#3A4540]">Guiar sin aconsejar. Sin juicios. Sin imponer decisiones.</p>
        </div>

        {/* MAP CORE */}
        <section className="mt-6 sm:mt-8 relative">
          {/* Central node + definition */}
          <div className="grid lg:grid-cols-[1.05fr_1fr] gap-3 items-stretch">
            <div className="rounded-[28px] border-[2.5px] border-[var(--ink)] bg-[var(--ink)] text-white p-5 sm:p-6 relative overflow-hidden">
              <div className="flex items-start justify-between gap-3">
                <div className="w-11 h-11 rounded-full bg-[var(--amber)] text-black grid place-items-center shrink-0"><Mountain size={22} strokeWidth={2.4} /></div>
                <span className="text-[11px] font-extrabold tracking-[0.18em] bg-white/15 rounded-full px-3 py-1.5">ORIENTAR ≠ ACONSEJAR</span>
              </div>
              <p className="display text-[clamp(1.5rem,3.5vw,2.2rem)] leading-[1.02] font-black mt-5">Como un guía<br />de montaña.</p>
              <p className="mt-3 text-[14px] sm:text-[15px] leading-relaxed text-white/85 max-w-[440px]">Acompaña el camino, no decide por el otro. Guía sin emitir juicios de valor ni imponer decisiones.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="bg-white text-black text-[12px] font-bold rounded-full px-3 py-1.5">✕ Sin juicios</span>
                <span className="bg-white text-black text-[12px] font-bold rounded-full px-3 py-1.5">✕ Sin imponer</span>
                <span className="bg-[var(--amber)] text-black text-[12px] font-bold rounded-full px-3 py-1.5">✓ Guiar</span>
              </div>
            </div>

            {/* Enfoques - interactive map branches */}
            <div className="rounded-[28px] border-[2.5px] border-[var(--ink)] bg-white p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-extrabold tracking-[0.18em] uppercase">Se combinan · 3 enfoques</p>
                <Compass size={18} className="text-[var(--teal)]" />
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {enfoques.map((e) => {
                  const active = e.id === activeEnfoque;
                  return (
                    <button key={e.id} onClick={() => setActiveEnfoque(e.id)} aria-pressed={active} className={`rounded-2xl border-2 p-2 sm:p-3 text-left transition-all ${active ? "border-[var(--ink)] shadow-[3px_3px_0_var(--ink)]" : "border-black/10 hover:border-black/30"}`} style={{ background: active ? e.soft : "white" }}>
                      <e.icon size={20} style={{ color: e.color }} strokeWidth={2.4} />
                      <span className="block mt-2 font-extrabold leading-none text-[13px] sm:text-[15px] [overflow-wrap:anywhere]">{e.label}</span>
                      <span className="hidden sm:block text-[10px] font-bold tracking-widest text-black/50 mt-1">{e.tag}</span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 rounded-2xl bg-[var(--paper)] border border-black/10 p-3 sm:p-4 flex items-start gap-3">
                <span className="text-[11px] font-black tracking-widest bg-[var(--ink)] text-white rounded-full px-2 py-1 shrink-0 mt-0.5">ENFOQUE</span>
                <p className="text-[15px] sm:text-[16px] font-bold leading-snug [overflow-wrap:anywhere]"><span style={{ color: currentEnfoque.color }}>{currentEnfoque.label}:</span> {currentEnfoque.desc}.</p>
              </div>
              <p className="text-[12px] text-black/55 font-medium mt-2">Toca cada enfoque para ver qué aporta al mapa.</p>
            </div>
          </div>

          {/* Connector */}
          <div className="flex justify-center my-1"><ArrowDown className="text-[var(--ink)]" size={22} /></div>

          {/* EGAN */}
          <div className="rounded-[28px] border-[2.5px] border-[var(--ink)] bg-white overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 pt-4 sm:pt-5 pb-3">
              <div>
                <p className="text-[11px] font-extrabold tracking-[0.18em] text-[var(--teal)] uppercase">Modelo de Egan · 1990</p>
                <h2 className="display text-[clamp(1.6rem,4vw,2.4rem)] font-black leading-none mt-1">3 fases, en orden</h2>
              </div>
              <span className="bg-[var(--coral)] text-white font-black rounded-full w-11 h-11 grid place-items-center text-[20px] shrink-0">3</span>
            </div>

            <div className="px-3 sm:px-5 pb-4">
              <div className="grid md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-2 items-stretch">
                {fases.map((f, i) => (
                  <div key={f.n} className="contents">
                    <button onClick={() => setActiveFase(i)} aria-pressed={activeFase === i} className={`text-left rounded-[22px] border-2 p-4 transition-all ${activeFase === i ? "border-[var(--ink)] bg-[var(--teal-soft)] shadow-[3px_3px_0_var(--ink)]" : "border-black/10 bg-[var(--paper)] hover:border-black/30"}`}>
                      <div className="flex items-center justify-between">
                        <span className="w-9 h-9 rounded-full bg-[var(--ink)] text-white grid place-items-center font-black text-[16px]">{f.n}</span>
                        <f.icon size={20} className="text-[var(--teal)]" />
                      </div>
                      <span className="block mt-3 font-extrabold leading-[1.05] text-[16px] sm:text-[18px] [overflow-wrap:anywhere]">{f.title}</span>
                      <span className="block mt-1.5 text-[13px] leading-snug text-black/65 [overflow-wrap:anywhere]">{f.desc}</span>
                    </button>
                    {i < 2 && <div className="hidden md:flex items-center justify-center"><ArrowRight size={22} /></div>}
                    {i < 2 && <div className="flex md:hidden justify-center py-0.5"><ArrowDown size={20} /></div>}
                  </div>
                ))}
              </div>
              <div className="mt-3 mx-1 rounded-2xl bg-[var(--ink)] text-white px-4 py-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-[11px] font-black tracking-widest text-[var(--amber)]">FASE {currentFase.n} · EN UNA FRASE</span>
                <span className="font-bold text-[14px] sm:text-[15px] [overflow-wrap:anywhere]">{currentFase.title} → {currentFase.desc.toLowerCase()}.</span>
              </div>
            </div>
          </div>

          {/* EXAM + QUIZ */}
          <div className="grid md:grid-cols-[1.15fr_1fr] gap-3 mt-3">
            <div className="rounded-[28px] bg-[var(--coral)] text-white p-5 sm:p-6 border-[2.5px] border-[var(--ink)] relative overflow-hidden">
              <div className="flex items-center gap-2"><BookOpen size={18} /><span className="text-[11px] font-black tracking-[0.2em]">CAE EN EXAMEN</span></div>
              <p className="display text-[clamp(1.4rem,3.5vw,2rem)] font-black leading-[1.05] mt-3">«¿Cuántas fases<br />tiene el modelo<br />de Egan?» → <span className="bg-white text-[var(--coral)] px-2 rounded-lg inline-block">3</span></p>
              <p className="mt-3 text-[13px] leading-snug text-white/90 font-medium">Aparece en el manual y en la presentación UF3, <strong>no en el repaso.</strong></p>
              <div className="mt-4 inline-flex items-center gap-1.5 bg-black/20 rounded-full px-3 py-1.5 text-[12px] font-bold"><Sparkles size={14} /> Memoriza: 3 fases = 3 pasos del guía</div>
            </div>

            <div className="rounded-[28px] border-[2.5px] border-[var(--ink)] bg-[var(--amber-soft)] p-5 sm:p-6">
              <p className="text-[11px] font-black tracking-[0.2em] uppercase">Comprueba en 5 segundos</p>
              <p className="font-extrabold text-[18px] leading-snug mt-2 [overflow-wrap:anywhere]">¿Cuántas fases tiene el modelo de Egan?</p>
              <div className="flex gap-2 mt-4">
                {[2, 3, 4].map((n) => (
                  <button key={n} onClick={() => setAnswer(n)} className={`flex-1 h-12 rounded-full border-2 font-black text-[18px] transition-all ${answer === n ? (n === 3 ? "bg-[var(--teal)] text-white border-[var(--ink)]" : "bg-[var(--coral)] text-white border-[var(--ink)]") : "bg-white border-[var(--ink)] hover:bg-white"}`}>{n}</button>
                ))}
              </div>
              {answer !== null && (
                <p className={`mt-3 rounded-xl px-3 py-2.5 text-[14px] font-bold flex items-start gap-2 ${answer === 3 ? "bg-[var(--teal-soft)]" : "bg-white"}`}>
                  {answer === 3 ? <Check size={18} className="shrink-0 mt-0.5 text-[var(--teal)]" /> : <X size={18} className="shrink-0 mt-0.5 text-[var(--coral)]" />}
                  {answer === 3 ? "Correcto: 3 fases. Clarificación → Metas → Acción." : "No. Repasa arriba: son 3 fases. Toca la fase 1 para empezar de nuevo."}
                </p>
              )}
              {answer === null && <p className="mt-3 text-[13px] text-black/60 font-medium">Elige una respuesta para comprobarlo.</p>}
            </div>
          </div>

          {/* FOOTNOTE MAP LEGEND */}
          <div className="mt-4 flex flex-wrap justify-center gap-2 text-[12px] font-bold text-black/60">
            <span className="bg-white border border-black/10 rounded-full px-3 py-1.5">Guía = acompaña</span>
            <span className="bg-white border border-black/10 rounded-full px-3 py-1.5">3 enfoques se combinan</span>
            <span className="bg-white border border-black/10 rounded-full px-3 py-1.5">Egan 1990 = 3 fases</span>
          </div>
        </section>
      </main>
    </div>
  );
}
