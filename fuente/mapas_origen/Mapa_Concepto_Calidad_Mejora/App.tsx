import React, { useState } from "react";
import { Scale, Users, HeartPulse, Search, AlertTriangle, Wrench, Eye, Cpu, ClipboardList, MessageSquareText, FileWarning, BarChart3, Landmark, ShieldCheck, BadgeCheck, ArrowRight, ArrowDown, Sparkles } from "lucide-react";

type Focus = "todo" | "calidad" | "mejora";

export default function App() {
  const [focus, setFocus] = useState<Focus>("todo");
  const dim = (side: "calidad" | "mejora") => focus !== "todo" && focus !== side ? "opacity-40 saturate-50 scale-[0.99]" : "opacity-100";
  const centerDim = focus === "todo" ? "" : "ring-4 ring-[var(--gold)]";

  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)", minHeight: "100vh", background: "var(--paper)" }} className="overflow-x-clip">
      <div className="max-w-[1220px] mx-auto px-3 sm:px-6 pb-8">
        {/* Header */}
        <header className="pt-4 sm:pt-6 pb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="bg-[var(--ink)] text-white text-[11px] sm:text-xs font-bold tracking-wide px-2.5 py-1.5 rounded-full">UF4 · RECLAMACIONES Y CALIDAD</span>
            <span className="border border-[var(--ink)] text-[11px] sm:text-xs font-bold px-2.5 py-1.5 rounded-full bg-white">FICHA 25 DE 30</span>
          </div>
          <span className="text-xs font-semibold text-[var(--muted)]">1 min de lectura · Mapa de conceptos</span>
        </header>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 mt-1">
          <div className="min-w-0">
            <h1 className="text-[clamp(2rem,6vw,4rem)] leading-[0.92] font-black tracking-tight">Calidad y mejora<br className="hidden sm:block" /> del servicio</h1>
            <p className="mt-3 max-w-[620px] text-[15px] sm:text-base leading-snug text-[var(--muted)] font-medium">
              La calidad <span className="text-[var(--ink)] font-bold">se apoya en un marco y tres pilares</span> y <span className="text-[var(--ink)] font-bold">se logra con mejora continua:</span> evaluar, detectar fallos y actuar.
            </p>
          </div>
          {/* Focus controls */}
          <div className="flex flex-wrap gap-2 shrink-0" role="group" aria-label="Enfocar el mapa">
            {([
              ["todo", "Todo el mapa"],
              ["calidad", "Solo Calidad"],
              ["mejora", "Solo Mejora"],
            ] as [Focus, string][]).map(([v, label]) => (
              <button key={v} onClick={() => setFocus(v)} aria-pressed={focus === v}
                className={`px-3.5 py-2 rounded-full text-sm font-bold border-2 transition ${focus === v ? "bg-[var(--ink)] text-white border-[var(--ink)]" : "bg-white border-[var(--ink)] hover:bg-[var(--surface-2)]"}`}>
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* LEGEND / reading */}
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
          <span className="inline-flex items-center gap-1.5 bg-white border border-[var(--ink)] rounded-full px-2.5 py-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[var(--primary)] inline-block" /> SE BASA EN</span>
          <span className="inline-flex items-center gap-1.5 bg-white border border-[var(--ink)] rounded-full px-2.5 py-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[var(--coral)] inline-block" /> SE LOGRA CON</span>
          <span className="inline-flex items-center gap-1.5 bg-white border border-[var(--ink)] rounded-full px-2.5 py-1.5"><ArrowRight size={14} /> CICLO · MEJORA CONTINUA</span>
        </div>

        {/* MAP */}
        <main className="mt-4">
          <div className="grid lg:grid-cols-[1fr_300px_1fr] gap-3 lg:gap-4 items-stretch">
            {/* CALIDAD */}
            <section aria-label="Calidad" className={`transition ${dim("calidad")}`}>
              <div className="h-full bg-[var(--surface-2)] border-2 border-[var(--ink)] rounded-[22px] overflow-hidden shadow-[5px_5px_0_var(--ink)]">
                <div className="bg-[var(--primary)] text-white px-4 py-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2"><HeartPulse size={22} /><h2 className="text-xl sm:text-2xl font-black leading-none">CALIDAD</h2></div>
                  <span className="text-[11px] font-bold bg-white/20 px-2 py-1 rounded-full">SE BASA EN</span>
                </div>
                <div className="p-3 sm:p-4 space-y-3">
                  <div className="bg-white border-2 border-[var(--ink)] rounded-2xl p-3">
                    <p className="text-[11px] font-extrabold tracking-widest text-[var(--primary)] flex items-center gap-1"><Scale size={14} /> MARCO NORMATIVO</p>
                    <ul className="mt-2 space-y-2 text-[13px] sm:text-sm font-semibold leading-snug">
                      <li className="flex gap-2"><span className="shrink-0 w-6 h-6 rounded-full bg-[var(--ink)] text-white grid place-items-center text-[11px] font-black">1</span><span><b>Constitución Española</b> · arts. <b>41</b> y <b>43</b></span></li>
                      <li className="flex gap-2"><span className="shrink-0 w-6 h-6 rounded-full bg-[var(--ink)] text-white grid place-items-center text-[11px] font-black">2</span><span><b>Ley General de Sanidad</b></span></li>
                      <li className="flex gap-2"><span className="shrink-0 w-6 h-6 rounded-full bg-[var(--ink)] text-white grid place-items-center text-[11px] font-black">3</span><span><b>Ley 16/2003</b> de cohesión y calidad del SNS</span></li>
                    </ul>
                  </div>
                  <div className="bg-white border-2 border-[var(--ink)] rounded-2xl p-3">
                    <p className="text-[11px] font-extrabold tracking-widest text-[var(--primary)] flex items-center gap-1"><Users size={14} /> 3 PILARES</p>
                    <div className="mt-2.5 grid grid-cols-3 gap-1.5 sm:gap-2 text-center">
                      {[
                        ["EQUIDAD", "Para todas las personas"],
                        ["CALIDAD", "Buena atención"],
                        ["PARTICIPACIÓN", "Pacientes implicados"],
                      ].map(([t, d]) => (
                        <div key={t} className="bg-[var(--paper)] border border-[var(--ink)] rounded-xl px-1 py-2.5 min-w-0">
                          <div className="text-[10px] sm:text-[13px] font-black leading-tight [overflow-wrap:anywhere]">{t}</div>
                          <div className="text-[11px] leading-tight text-[var(--muted)] mt-1 font-medium">{d}</div>
                        </div>
                      ))}
                    </div>
                    <p className="mt-2 text-center text-xs font-bold">Equidad + Calidad + Participación</p>
                  </div>
                </div>
              </div>
            </section>

            {/* CENTER */}
            <section aria-label="Concepto central" className="flex flex-col justify-center">
              <div className={`relative bg-[var(--ink)] text-white rounded-[26px] p-4 sm:p-5 text-center border-2 border-[var(--ink)] shadow-[5px_5px_0_var(--coral)] transition ${centerDim}`}>
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[var(--gold)] text-[var(--ink)] text-[11px] font-black px-2.5 py-1 rounded-full border-2 border-[var(--ink)] whitespace-nowrap">CONCEPTO CENTRAL</span>
                <p className="text-[11px] tracking-[0.18em] font-bold text-white/70 mt-2">FICHA 25</p>
                <h2 className="display text-[clamp(1.7rem,4vw,2.5rem)] leading-[0.95] font-black mt-1">Calidad<br />y mejora<br />del servicio</h2>
                <div className="mt-3 grid grid-cols-2 gap-2 text-left">
                  <div className="bg-[var(--primary)] rounded-xl p-2.5"><p className="text-[10px] font-black tracking-widest">← CALIDAD</p><p className="text-xs font-semibold leading-snug mt-1">Qué debe garantizar el sistema</p></div>
                  <div className="bg-[var(--coral)] rounded-xl p-2.5"><p className="text-[10px] font-black tracking-widest">MEJORA →</p><p className="text-xs font-semibold leading-snug mt-1">Cómo se corrige y se avanza</p></div>
                </div>
                <p className="mt-3 text-xs leading-snug text-white/80 font-medium">No es solo cumplir normas:<br /><b className="text-white">es medir, escuchar y corregir.</b></p>
              </div>
              <div className="hidden lg:flex justify-center my-1 text-[var(--muted)]"><ArrowDown size={18} /></div>
              <p className="hidden lg:block text-center text-xs font-bold text-[var(--muted)]">Lee de izquierda a derecha:<br />marco → pilares → ciclo de mejora</p>
              <div className="lg:hidden flex justify-center my-2"><ArrowDown size={20} className="text-[var(--ink)]" /></div>
            </section>

            {/* MEJORA */}
            <section aria-label="Mejora del servicio" className={`transition ${dim("mejora")}`}>
              <div className="h-full bg-[#FFF1E8] border-2 border-[var(--ink)] rounded-[22px] overflow-hidden shadow-[5px_5px_0_var(--ink)]">
                <div className="bg-[var(--coral)] text-white px-4 py-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2"><Sparkles size={22} /><h2 className="text-xl sm:text-2xl font-black leading-none">MEJORA DEL SERVICIO</h2></div>
                  <span className="text-[11px] font-bold bg-black/20 px-2 py-1 rounded-full whitespace-nowrap">SE LOGRA CON</span>
                </div>
                <div className="p-3 sm:p-4 space-y-3">
                  {/* Cycle */}
                  <div className="bg-white border-2 border-[var(--ink)] rounded-2xl p-3">
                    <p className="text-[11px] font-extrabold tracking-widest text-[var(--coral)] flex items-center gap-1"><Wrench size={14} /> CICLO · 3 PASOS</p>
                    <div className="mt-2.5 flex items-center gap-1">
                      <div className="flex-1 bg-[var(--paper)] border border-[var(--ink)] rounded-xl px-2 py-2 text-center"><Search size={18} className="mx-auto" /><p className="text-[12px] font-black leading-tight mt-1">1. EVALUAR</p></div>
                      <ArrowRight size={16} className="shrink-0" />
                      <div className="flex-1 bg-[#FFE4D6] border border-[var(--ink)] rounded-xl px-2 py-2 text-center"><AlertTriangle size={18} className="mx-auto" /><p className="text-[12px] font-black leading-tight mt-1">2. DETECTAR FALLOS</p></div>
                      <ArrowRight size={16} className="shrink-0" />
                      <div className="flex-1 bg-[var(--coral)] text-white border border-[var(--ink)] rounded-xl px-2 py-2 text-center"><Wrench size={18} className="mx-auto" /><p className="text-[12px] font-black leading-tight mt-1">3. APLICAR ACCIONES</p></div>
                    </div>
                    <p className="text-[11px] text-center font-bold mt-2 text-[var(--muted)]">Y vuelta a evaluar ↻</p>
                  </div>

                  {/* Dimensiones */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-white border-2 border-[var(--ink)] rounded-2xl p-3"><Cpu size={20} className="text-[var(--blue)]" /><p className="text-[11px] font-black tracking-widest mt-1 text-[var(--blue)]">DIMENSIÓN</p><p className="font-black leading-tight">Técnica</p><p className="text-xs text-[var(--muted)] font-medium leading-snug">Cómo se hace: eficacia, seguridad, procedimientos.</p></div>
                    <div className="bg-white border-2 border-[var(--ink)] rounded-2xl p-3"><Eye size={20} className="text-[var(--coral)]" /><p className="text-[11px] font-black tracking-widest mt-1 text-[var(--coral)]">DIMENSIÓN</p><p className="font-black leading-tight">Percibida</p><p className="text-xs text-[var(--muted)] font-medium leading-snug">Cómo se vive: trato, espera, satisfacción.</p></div>
                  </div>

                  {/* Instrumentos */}
                  <div className="bg-white border-2 border-[var(--ink)] rounded-2xl p-3">
                    <p className="text-[11px] font-extrabold tracking-widest text-[var(--coral)] flex items-center gap-1"><ClipboardList size={14} /> 4 INSTRUMENTOS · ¿CON QUÉ SE MIDE?</p>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {[
                        [ClipboardList, "Encuestas", "Preguntar"],
                        [FileWarning, "Quejas", "Insatisfacción"],
                        [MessageSquareText, "Sugerencias", "Ideas de mejora"],
                        [BarChart3, "Indicadores", "Datos y cifras"],
                      ].map(([Icon, t, d]: any) => (
                        <div key={t} className="flex gap-2 items-start bg-[var(--paper)] border border-[var(--ink)] rounded-xl p-2"><Icon size={18} className="shrink-0 mt-0.5" /><div><p className="text-[13px] font-black leading-none">{t}</p><p className="text-[11px] text-[var(--muted)] font-medium leading-tight mt-0.5">{d}</p></div></div>
                      ))}
                    </div>
                  </div>

                  {/* Normativas */}
                  <div className="bg-white border-2 border-[var(--ink)] rounded-2xl p-3">
                    <p className="text-[11px] font-extrabold tracking-widest text-[var(--coral)] flex items-center gap-1"><Landmark size={14} /> NORMATIVAS DE LA MEJORA</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <span className="inline-flex items-center gap-1 bg-[var(--surface-2)] border border-[var(--ink)] rounded-full px-2 py-1 text-xs font-bold"><BadgeCheck size={13} /> Ley de Autonomía</span>
                      <span className="inline-flex items-center gap-1 bg-[var(--surface-2)] border border-[var(--ink)] rounded-full px-2 py-1 text-xs font-bold"><ShieldCheck size={13} /> RGPD</span>
                      <span className="inline-flex items-center gap-1 bg-[var(--surface-2)] border border-[var(--ink)] rounded-full px-2 py-1 text-xs font-bold"><BadgeCheck size={13} /> Normas ISO</span>
                    </div>
                    <p className="text-[11px] text-[var(--muted)] font-medium mt-2 leading-snug">Autonomía del paciente · Protección de datos · Estándares de calidad ISO.</p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Bottom exam strip */}
          <div className="mt-4 bg-[var(--ink)] text-white rounded-[20px] p-4 sm:p-5 flex flex-col md:flex-row gap-4 md:items-center justify-between border-2 border-[var(--ink)]">
            <div className="min-w-0">
              <p className="text-[11px] font-black tracking-[0.18em] text-[var(--gold)]">PARA RECORDAR EN 10 SEGUNDOS</p>
              <p className="text-lg sm:text-xl font-bold leading-snug mt-1">Calidad = <span className="text-[#8FE6D6]">Equidad · Calidad · Participación</span> &nbsp;|&nbsp; Mejora = <span className="text-[#FFB59F]">Evaluar → Fallos → Acciones</span></p>
              <p className="text-sm text-white/70 font-medium mt-1">2 dimensiones: técnica + percibida · 4 instrumentos: encuestas, quejas, sugerencias, indicadores.</p>
            </div>
            <div className="shrink-0 bg-white text-[var(--ink)] rounded-2xl px-4 py-3 text-center">
              <p className="text-[11px] font-black tracking-widest">MARCO ↔ MEJORA</p>
              <p className="text-2xl font-black leading-none mt-1">CE · LGS · 16/2003</p>
              <p className="text-xs font-bold mt-1">Autonomía · RGPD · ISO</p>
            </div>
          </div>
        </main>
        <footer className="mt-4 text-center text-xs font-medium text-[var(--muted)]">UF4 · Ficha 25 de 30 · Calidad y mejora del servicio</footer>
      </div>
    </div>
  );
}
