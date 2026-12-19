import React from "react";
import { ArrowDown, ArrowRight, Database, FileText, Users } from "lucide-react";

const datos = [
  "Demográficos",
  "Socioeconómicos",
  "Organización sociopolítica",
  "Sistema sanitario",
  "Comportamientos sociales",
  "Calidad ambiental y factores de riesgo",
  "Estado de salud",
];

function Connector({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center" aria-hidden="true">
      <div className="v-line h-4" />
      <span className="link-pill">{label}</span>
      <div className="v-line h-4" />
    </div>
  );
}

function SmallConnector({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 py-1">
      <span className="h-[2px] w-5 bg-[var(--ink)] shrink-0" />
      <span className="link-pill !text-[.65rem] !py-1 !px-2">{label}</span>
      <span className="h-[2px] flex-1 bg-[var(--ink)]" />
    </div>
  );
}

export default function App() {
  return (
    <div
      data-safe-area-inset-root
      className="min-h-screen bg-[var(--paper)] text-[var(--ink)] overflow-x-clip"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}
    >
      {/* Header */}
      <header className="mx-auto max-w-[1120px] px-4 sm:px-6 pt-5 pb-2 flex flex-wrap items-center justify-between gap-3">
        <span className="text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase">UF4 · Reclamaciones y calidad</span>
        <span className="chip rounded-full px-3 py-1 text-xs font-bold">Ficha 24 de 30 · 1 min de lectura</span>
      </header>

      <main className="mx-auto max-w-[1120px] px-4 sm:px-6 pb-10">
        {/* Título */}
        <div className="mt-2 mb-5 sm:mb-7">
          <h1 className="font-display font-bold leading-[0.95] tracking-tight text-[clamp(2.2rem,7vw,4.4rem)] [overflow-wrap:anywhere]">
            Sistemas de<br />información sanitarios <span className="inline-block bg-[var(--teal)] text-white px-3 py-1 rounded-full text-[0.62em] align-middle">SIS</span>
          </h1>
        </div>

        {/* MAPA */}
        <section aria-label="Mapa de conceptos: Sistemas de información sanitarios" className="rounded-[22px] border-2 border-[var(--ink)] bg-[var(--surface)] p-3 sm:p-6 md:p-8 shadow-[6px_6px_0_var(--ink)] overflow-x-clip">
          
          {/* NODO CENTRAL */}
          <div className="flex justify-center">
            <div className="node rounded-[50%] px-6 py-5 sm:px-14 sm:py-7 text-center bg-[var(--teal-soft)] max-w-full">
              <p className="font-display font-bold text-[clamp(1.35rem,5vw,2.3rem)] leading-none [overflow-wrap:anywhere]">SISTEMAS DE<br />INFORMACIÓN<br />SANITARIOS</p>
              <p className="mt-2 text-xs sm:text-sm font-bold tracking-[0.22em]">· SIS ·</p>
            </div>
          </div>

          <Connector label="es" />

          {/* DEFINICIÓN */}
          <div className="mx-auto max-w-[820px] node rounded-2xl p-4 sm:p-5 text-center">
            <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[var(--teal)]">Definición</p>
            <p className="mt-2 text-[15px] sm:text-[19px] leading-snug font-medium [overflow-wrap:anywhere]">
              Conjunto <strong>estructurado</strong> de recursos <strong>tecnológicos, humanos y normativos</strong> para <strong>recopilar, almacenar, procesar, analizar y distribuir</strong> información de salud.
            </p>
          </div>

          {/* MISIONES + ELEMENTOS */}
          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {/* Misiones */}
            <div>
              <div className="flex justify-center"><span className="link-pill bg-[var(--amber-soft)]">tiene 2 misiones</span></div>
              <div className="mt-3 space-y-2">
                <div className="chip rounded-xl p-3 flex gap-3 items-start">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-[var(--ink)] text-white grid place-items-center font-bold text-sm">1</span>
                  <p className="text-sm sm:text-[15px] leading-snug"><strong>Convertir datos</strong> en información</p>
                </div>
                <div className="chip rounded-xl p-3 flex gap-3 items-start">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-[var(--ink)] text-white grid place-items-center font-bold text-sm">2</span>
                  <p className="text-sm sm:text-[15px] leading-snug"><strong>Posibilitar su utilización</strong></p>
                </div>
              </div>
            </div>
            {/* Elementos */}
            <div>
              <div className="flex justify-center"><span className="link-pill bg-[var(--blue-soft)]">elementos básicos</span></div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="chip rounded-xl p-3 text-center">
                  <Database className="mx-auto w-6 h-6" aria-hidden="true" />
                  <p className="mt-1 font-bold text-sm sm:text-base">Datos</p>
                </div>
                <div className="chip rounded-xl p-3 text-center">
                  <Users className="mx-auto w-6 h-6" aria-hidden="true" />
                  <p className="mt-1 font-bold text-sm sm:text-base">Personal</p>
                </div>
              </div>
              <p className="mt-2 text-center text-xs text-[var(--muted)]">Sin datos y sin personal no hay sistema.</p>
            </div>
          </div>

          {/* SE DIVIDE EN */}
          <div className="mt-7 flex flex-col items-center">
            <div className="v-line h-5" aria-hidden="true" />
            <span className="link-pill !text-sm !px-4 !py-1.5 bg-[var(--ink)] text-white">se divide en</span>
            <div className="v-line h-5" aria-hidden="true" />
            <div className="flex items-center gap-2 w-full max-w-[760px]" aria-hidden="true">
              <span className="h-[2px] flex-1 bg-[var(--ink)]" />
              <ArrowDown className="w-4 h-4 shrink-0" />
              <span className="h-[2px] flex-1 bg-[var(--ink)]" />
            </div>
          </div>

          {/* REGISTROS */}
          <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 items-start">
            {/* MANUAL */}
            <article className="rounded-2xl border-2 border-[var(--ink)] overflow-hidden bg-white">
              <header className="bg-[var(--amber)] px-4 py-3 flex items-center gap-2">
                <FileText className="w-5 h-5 shrink-0" aria-hidden="true" />
                <h2 className="font-display font-bold text-lg sm:text-xl leading-tight">Registro manual</h2>
              </header>
              <div className="p-3 sm:p-4 space-y-3">
                <div>
                  <SmallConnector label="es" />
                  <p className="text-sm sm:text-[15px] leading-snug bg-[var(--amber-soft)] rounded-xl px-3 py-2 border border-[var(--ink)]"><strong>Documentos físicos:</strong> hojas, libros, fichas</p>
                </div>
                <div>
                  <SmallConnector label="ventajas" />
                  <ul className="space-y-1.5">
                    {["Bajo coste", "Acceso inmediato", "Sin informática"].map((t) => (
                      <li key={t} className="chip rounded-lg px-3 py-1.5 text-sm flex gap-2"><span aria-hidden="true">✓</span><span>{t}</span></li>
                    ))}
                  </ul>
                </div>
                <div>
                  <SmallConnector label="inconvenientes" />
                  <ul className="space-y-1.5">
                    {["Errores humanos", "Lento", "Almacenamiento", "Sin integración"].map((t) => (
                      <li key={t} className="chip rounded-lg px-3 py-1.5 text-sm flex gap-2 bg-[var(--coral-soft)]"><span aria-hidden="true">×</span><span>{t}</span></li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>

            {/* AUTOMATIZADO */}
            <article className="rounded-2xl border-2 border-[var(--ink)] overflow-hidden bg-white">
              <header className="bg-[var(--teal)] text-white px-4 py-3 flex items-center gap-2">
                <Database className="w-5 h-5 shrink-0" aria-hidden="true" />
                <h2 className="font-display font-bold text-lg sm:text-xl leading-tight">Registro automatizado</h2>
              </header>
              <div className="p-3 sm:p-4 space-y-3">
                <div>
                  <SmallConnector label="es" />
                  <p className="text-sm sm:text-[15px] leading-snug bg-[var(--teal-soft)] rounded-xl px-3 py-2 border border-[var(--ink)]"><strong>Software y bases de datos</strong> <span className="text-[var(--muted)]">(historia clínica electrónica)</span></p>
                </div>
                <div>
                  <SmallConnector label="ventajas" />
                  <ul className="space-y-1.5">
                    {["Acceso rápido y remoto", "Menos errores", "Más seguridad", "Integración"].map((t) => (
                      <li key={t} className="chip rounded-lg px-3 py-1.5 text-sm flex gap-2"><span aria-hidden="true">✓</span><span>{t}</span></li>
                    ))}
                  </ul>
                </div>
                <div>
                  <SmallConnector label="inconvenientes" />
                  <ul className="space-y-1.5">
                    {["Coste inicial", "Formación", "Dependencia tecnológica", "Riesgo de pérdida"].map((t) => (
                      <li key={t} className="chip rounded-lg px-3 py-1.5 text-sm flex gap-2 bg-[var(--coral-soft)]"><span aria-hidden="true">×</span><span>{t}</span></li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </div>

          {/* ESPEJO VISUAL */}
          <div className="mt-4 hidden md:flex items-stretch gap-5 text-center text-xs font-bold" aria-hidden="true">
            <p className="flex-1">FÍSICO · PAPEL · CERCA</p>
            <p className="flex-1">DIGITAL · BASE DE DATOS · EN RED</p>
          </div>

          {/* 7 DATOS */}
          <div className="mt-7">
            <div className="flex flex-col items-center">
              <div className="v-line h-5" aria-hidden="true" />
              <span className="link-pill !text-sm !px-4 !py-1.5">mide necesidades de salud con</span>
              <div className="v-line h-5" aria-hidden="true" />
            </div>
            <div className="node rounded-2xl p-3 sm:p-5 bg-[var(--surface)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display font-bold text-xl sm:text-2xl">Datos básicos <span className="text-[var(--teal)]">(7)</span></h2>
                <span className="chip rounded-full px-3 py-1 text-xs font-bold">para medir necesidades de salud</span>
              </div>
              <ol className="mt-4 flex flex-wrap gap-2">
                {datos.map((d, i) => (
                  <li key={d} className="flex items-center gap-1.5 flex-1 min-w-[150px] sm:min-w-[180px]">
                    <span className="chip rounded-xl px-2.5 py-2 flex items-center gap-2 w-full bg-white">
                      <span className="shrink-0 w-7 h-7 rounded-full bg-[var(--teal)] text-white grid place-items-center font-bold text-sm">{i + 1}</span>
                      <span className="text-[13px] sm:text-sm font-semibold leading-tight [overflow-wrap:anywhere]">{d}</span>
                    </span>
                    {i < datos.length - 1 && <ArrowRight className="w-4 h-4 shrink-0 hidden sm:block" aria-hidden="true" />}
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-center text-sm text-[var(--muted)]">1 → 7 &nbsp;·&nbsp; Si falta uno, la foto de la necesidad queda incompleta.</p>
            </div>
          </div>

          {/* LECTURA RÁPIDA */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
            <p className="rounded-xl border-2 border-dashed border-[var(--ink)] px-3 py-2 text-sm"><strong>Manual</strong> = barato, pero lento y sin integrar</p>
            <p className="rounded-xl border-2 border-dashed border-[var(--ink)] px-3 py-2 text-sm"><strong>Automatizado</strong> = rápido y seguro, pero cuesta y depende de la tecnología</p>
            <p className="rounded-xl border-2 border-dashed border-[var(--ink)] px-3 py-2 text-sm"><strong>SIS</strong> = datos → información → uso</p>
          </div>
        </section>

        <p className="mt-4 text-center text-xs text-[var(--muted)]">Ficha 24 de 30 · Sistemas de información sanitarios</p>
      </main>
    </div>
  );
}
