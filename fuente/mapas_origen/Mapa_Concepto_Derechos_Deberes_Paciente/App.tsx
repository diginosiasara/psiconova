import React from "react";
import { Scale, BookOpenText, FileCheck2, HeartPulse, ArrowDown } from "lucide-react";

export default function App() {
  return (
    <div
      data-safe-area-inset-root
      className="min-h-screen bg-[var(--paper)] text-[var(--ink)]"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}
    >
      <main className="mx-auto w-full max-w-[1120px] px-4 pb-6 pt-4 sm:px-6 sm:pt-5">
        {/* Top meta */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[var(--primary)]">
            Psicosocial · Mapa de ideas
          </p>
          <p className="rounded-full border border-[var(--line)] bg-white px-3 py-1 text-[11px] font-bold tracking-wide">
            FICHA 18 DE 30 · 1 MIN
          </p>
        </div>

        <h1 className="mt-3 max-w-[820px] font-display text-[clamp(1.9rem,5.2vw,3.4rem)] font-black leading-[0.95] tracking-tight [overflow-wrap:anywhere]">
          Derechos y deberes del paciente
        </h1>
        <p className="mt-2 max-w-[760px] text-[15px] leading-snug text-[#4b5563] [overflow-wrap:anywhere]">
          Una misma idea, regulada por <strong className="text-[var(--ink)]">3 normas</strong>. El centro es el paciente; cada norma añade una capa.
        </p>

        {/* CONCEPT MAP */}
        <section aria-label="Mapa de conceptos: derechos y deberes del paciente" className="mt-5 sm:mt-7">
          {/* Central node */}
          <div className="mx-auto max-w-[620px] text-center">
            <div className="relative overflow-hidden rounded-[22px] bg-[var(--ink)] px-5 py-5 text-white shadow-[0_14px_30px_rgba(26,30,35,0.18)] sm:px-8 sm:py-6">
              <p className="text-[10px] font-bold tracking-[0.22em] text-[#cbd5e1]">CONCEPTO CENTRAL</p>
              <p className="mt-1 font-display text-[clamp(1.35rem,4.4vw,2.15rem)] font-black leading-[1.02] [overflow-wrap:anywhere]">
                DERECHOS Y DEBERES<br className="hidden sm:block" /> DEL PACIENTE
              </p>
              <div className="mx-auto mt-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[12px] font-bold">
                <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                se regula por · 3 normas
              </div>
            </div>
            <div className="mx-auto flex h-7 w-px bg-[var(--line-strong)]" aria-hidden="true" />
            <div className="mx-auto flex items-center justify-center gap-1 text-[11px] font-bold tracking-[0.16em] text-[var(--primary)] uppercase">
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" /> Qué dice cada norma
            </div>
          </div>

          {/* Branches */}
          <div className="relative mt-4">
            {/* Desktop horizontal connector */}
            <div aria-hidden="true" className="absolute left-[16.7%] right-[16.7%] top-0 hidden h-px bg-[var(--line-strong)] md:block" />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-4">
              {/* 1 */}
              <article className="relative overflow-hidden rounded-[20px] border border-[var(--line)] bg-white shadow-[0_6px_20px_rgba(0,0,0,0.05)]">
                <div aria-hidden="true" className="mx-auto hidden h-6 w-px bg-[var(--line-strong)] md:block" />
                <div className="border-t-4 border-t-[#b45309] px-4 pb-4 pt-3 sm:px-5 sm:pb-5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fef3c7] text-[#92400e]"><HeartPulse className="h-5 w-5" aria-hidden="true" /></span>
                    <span className="rounded-full bg-[var(--ink)] px-2.5 py-1 text-[11px] font-black text-white">01 · BASE</span>
                  </div>
                  <h2 className="mt-3 font-display text-[20px] font-black leading-tight [overflow-wrap:anywhere]">Constitución</h2>
                  <p className="text-[13px] font-bold tracking-wide text-[#b45309]">ART. 43</p>
                  <p className="mt-3 rounded-xl bg-[#fffbeb] px-3 py-3 text-[15px] font-bold leading-snug [overflow-wrap:anywhere]">
                    Derecho a la protección de la salud
                  </p>
                  <p className="mt-3 text-[13px] leading-snug text-[#4b5563] [overflow-wrap:anywhere]">El punto de partida: la salud está protegida como derecho.</p>
                </div>
              </article>

              {/* 2 */}
              <article className="relative overflow-hidden rounded-[20px] border-2 border-[var(--primary)] bg-white shadow-[0_10px_24px_rgba(15,76,92,0.12)]">
                <div aria-hidden="true" className="mx-auto hidden h-6 w-px bg-[var(--line-strong)] md:block" />
                <div className="border-t-4 border-t-[var(--primary)] px-4 pb-4 pt-3 sm:px-5 sm:pb-5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e0f2f1] text-[var(--primary)]"><BookOpenText className="h-5 w-5" aria-hidden="true" /></span>
                    <span className="rounded-full bg-[var(--primary)] px-2.5 py-1 text-[11px] font-black text-white">02 · REPARTE</span>
                  </div>
                  <h2 className="mt-3 font-display text-[20px] font-black leading-tight [overflow-wrap:anywhere]">Ley General de Sanidad</h2>
                  <p className="text-[13px] font-bold tracking-wide text-[var(--primary)]">14/1986</p>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-[var(--primary)] px-3 py-3 text-white">
                      <p className="text-[11px] font-black tracking-widest">ART. 10</p>
                      <p className="mt-1 text-[14px] font-bold leading-tight [overflow-wrap:anywhere]">Derechos del paciente</p>
                    </div>
                    <div className="rounded-xl border border-[var(--line)] bg-[var(--paper)] px-3 py-3">
                      <p className="text-[11px] font-black tracking-widest text-[var(--primary)]">ART. 11</p>
                      <p className="mt-1 text-[14px] font-bold leading-tight [overflow-wrap:anywhere]">Obligaciones</p>
                    </div>
                  </div>
                  <p className="mt-3 text-[13px] leading-snug text-[#4b5563] [overflow-wrap:anywhere]"><strong className="text-[var(--ink)]">10 = derechos · 11 = obligaciones.</strong> No los intercambies.</p>
                </div>
              </article>

              {/* 3 */}
              <article className="relative overflow-hidden rounded-[20px] border border-[var(--line)] bg-white shadow-[0_6px_20px_rgba(0,0,0,0.05)]">
                <div aria-hidden="true" className="mx-auto hidden h-6 w-px bg-[var(--line-strong)] md:block" />
                <div className="border-t-4 border-t-[#0f766e] px-4 pb-4 pt-3 sm:px-5 sm:pb-5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ccfbf1] text-[#0f766e]"><FileCheck2 className="h-5 w-5" aria-hidden="true" /></span>
                    <span className="rounded-full bg-[var(--ink)] px-2.5 py-1 text-[11px] font-black text-white">03 · DESARROLLA</span>
                  </div>
                  <h2 className="mt-3 font-display text-[20px] font-black leading-tight [overflow-wrap:anywhere]">Ley 41/2002</h2>
                  <p className="text-[13px] font-bold tracking-wide text-[#0f766e]">AUTONOMÍA DEL PACIENTE</p>

                  <p className="mt-3 text-[12px] font-black tracking-[0.14em] text-[#6b7280]">3 PILARES</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-[var(--ink)] px-2.5 py-1 text-[12px] font-bold text-white">Información</span>
                    <span className="rounded-full bg-[var(--ink)] px-2.5 py-1 text-[12px] font-bold text-white">Intimidad</span>
                    <span className="rounded-full bg-[var(--ink)] px-2.5 py-1 text-[12px] font-bold text-white">Autonomía</span>
                  </div>
                  <p className="mt-2 text-[13px] leading-snug text-[#4b5563] [overflow-wrap:anywhere]">Autonomía = <strong className="text-[var(--ink)]">consentimiento informado</strong>.</p>

                  <p className="mt-3 text-[12px] font-black tracking-[0.14em] text-[#6b7280]">3 DOCUMENTOS</p>
                  <ul className="mt-2 space-y-1.5 text-[13.5px] font-semibold leading-snug">
                    <li className="flex gap-2 [overflow-wrap:anywhere]"><span aria-hidden="true" className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0f766e]" /> Historia clínica</li>
                    <li className="flex gap-2 [overflow-wrap:anywhere]"><span aria-hidden="true" className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0f766e]" /> Informe de alta</li>
                    <li className="flex gap-2 [overflow-wrap:anywhere]"><span aria-hidden="true" className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0f766e]" /> Instrucciones previas</li>
                  </ul>
                </div>
              </article>
            </div>
          </div>

          {/* Memory strip */}
          <div className="mt-4 flex flex-col gap-2 rounded-[18px] bg-[var(--ink)] px-4 py-3.5 text-white sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5">
            <p className="text-[12px] font-black tracking-[0.18em] text-[#cbd5e1]">PARA RECORDAR</p>
            <p className="text-[14px] font-bold leading-snug [overflow-wrap:anywhere]">
              <span className="text-[#fbbf24]">43 → salud</span>
              <span className="mx-2 text-white/40">·</span>
              <span>10 → derechos</span>
              <span className="mx-2 text-white/40">·</span>
              <span>11 → obligaciones</span>
              <span className="mx-2 text-white/40">·</span>
              <span>41/2002 → autonomía</span>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
