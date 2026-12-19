import { Brain, Dna, BookOpen, Baby, Layers, Target, Lightbulb, GitBranch, ArrowDown } from "lucide-react";

export default function App() {
  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)", minHeight: "100dvh", background: "var(--bg)" }} className="overflow-x-clip">
      <header data-safe-area-sticky-top style={{ top: "var(--safe-area-inset-top)" }} className="sticky z-30 bg-[var(--bg)]/95 backdrop-blur border-b-2 border-[var(--ink)]">
        <div className="max-w-[1240px] mx-auto px-3 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-[var(--primary)] text-white grid place-items-center font-display font-black text-[14px]">P</span>
            <span className="text-[11px] font-bold tracking-[0.14em]">PSICOLOGÍA · FICHA 2 DE 30</span>
          </div>
          <div className="flex items-center gap-2 text-[11px] font-bold">
            <span className="px-2 py-1 rounded-full border border-[var(--ink)] bg-white">MAPA DE CONCEPTOS</span>
            <span className="px-2 py-1 rounded-full bg-[var(--ink)] text-white hidden sm:inline">1 MIN · DE UN VISTAZO</span>
          </div>
        </div>
      </header>

      <main className="max-w-[1240px] mx-auto px-3 sm:px-5 pb-4">
        <section className="pt-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h1 className="font-display font-black leading-[0.85] text-[clamp(36px,5.5vw,54px)] tracking-tight">Personalidad</h1>
            <p className="text-[13px] sm:text-[14px] font-medium text-[var(--muted)] leading-snug [overflow-wrap:anywhere]">Sigue las ramas desde el centro · <span className="text-[var(--ink)] font-bold">Pensar · Sentir · Actuar</span></p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[var(--primary-soft)] border-2 border-[var(--ink)] text-[11px] font-bold">ESTABLE ✦ FLEXIBLE</span>
        </section>

        {/* MAPA DE CONCEPTOS */}
        <section aria-label="Mapa de conceptos de personalidad" className="relative mt-3">
          {/* Conectores — solo en escritorio */}
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block" preserveAspectRatio="none" viewBox="0 0 100 100">
            <path d="M 38 22 L 46 40" fill="none" stroke="var(--ink)" strokeWidth="0.35" strokeDasharray="1.5 1" />
            <path d="M 62 22 L 54 40" fill="none" stroke="var(--ink)" strokeWidth="0.35" strokeDasharray="1.5 1" />
            <path d="M 38 78 L 46 60" fill="none" stroke="var(--ink)" strokeWidth="0.35" strokeDasharray="1.5 1" />
            <path d="M 62 78 L 54 60" fill="none" stroke="var(--ink)" strokeWidth="0.35" strokeDasharray="1.5 1" />
            <circle cx="50" cy="50" r="1" fill="var(--primary)" />
            <circle cx="38" cy="22" r="1" fill="var(--teal)" />
            <circle cx="62" cy="22" r="1" fill="var(--blue)" />
            <circle cx="38" cy="78" r="1" fill="var(--amber)" />
            <circle cx="62" cy="78" r="1" fill="var(--pink)" />
          </svg>

          {/* Etiquetas de las ramas — solo en escritorio */}
          <div className="pointer-events-none absolute left-[41%] top-[27%] z-10 hidden -translate-x-1/2 lg:block"><span className="rounded-full border border-[var(--ink)] bg-white px-2 py-0.5 text-[9px] font-black tracking-wider">SE COMPONE DE</span></div>
          <div className="pointer-events-none absolute left-[59%] top-[27%] z-10 hidden -translate-x-1/2 lg:block"><span className="rounded-full border border-[var(--ink)] bg-white px-2 py-0.5 text-[9px] font-black tracking-wider">SE EXPLICA CON</span></div>
          <div className="pointer-events-none absolute bottom-[27%] left-[41%] z-10 hidden -translate-x-1/2 lg:block"><span className="rounded-full border border-[var(--ink)] bg-white px-2 py-0.5 text-[9px] font-black tracking-wider">SE DESARROLLA EN</span></div>
          <div className="pointer-events-none absolute bottom-[27%] left-[59%] z-10 hidden -translate-x-1/2 lg:block"><span className="rounded-full border border-[var(--ink)] bg-white px-2 py-0.5 text-[9px] font-black tracking-wider">CAE EN EXAMEN</span></div>

          <div className="relative z-10 grid grid-cols-1 gap-2.5 lg:grid-cols-[1fr_300px_1fr] lg:gap-3">

            {/* NODO CENTRAL */}
            <article className="relative order-first overflow-hidden rounded-[24px] border-2 border-[var(--ink)] bg-white shadow-[4px_4px_0_var(--ink)] lg:col-start-2 lg:row-span-3 lg:self-center">
              <div className="bg-[var(--primary)] px-4 py-2.5 text-center text-white">
                <div className="flex items-center justify-center gap-2 text-[10px] font-bold tracking-[0.18em]"><Brain size={14} /> NODO CENTRAL</div>
                <h2 className="font-display text-[clamp(30px,5vw,42px)] font-black leading-[0.9] tracking-tight">PERSONALIDAD</h2>
              </div>
              <div className="p-3 sm:p-4">
                <p className="text-center font-display text-[16px] font-bold leading-[1.15] [overflow-wrap:anywhere]">Patrones <span className="bg-[var(--amber-soft)] px-1">relativamente estables</span> de pensamiento, emoción y conducta que te diferencian.</p>
                <p className="mt-2 text-center text-[12px] font-medium leading-snug text-[var(--muted)]">Estable, pero flexible para adaptarse.<br />RAE: «diferencia individual que constituye a cada persona y la distingue de otra».</p>
                <div className="mt-3 flex items-center gap-1.5 text-center">
                  <span className="flex-1 rounded-lg border border-[var(--ink)] bg-[var(--teal-soft)] py-1.5 text-[11px] font-bold">TEMPERAMENTO</span>
                  <span className="font-black">+</span>
                  <span className="flex-1 rounded-lg border border-[var(--ink)] bg-[var(--violet-soft)] py-1.5 text-[11px] font-bold">CARÁCTER</span>
                  <span className="font-black">=</span>
                  <span className="flex-1 rounded-lg border-2 border-[var(--ink)] bg-[var(--primary)] py-1.5 font-display text-[11px] font-black text-white">PERSONALIDAD</span>
                </div>
                <div className="mt-3 hidden items-center justify-center gap-1 text-[10px] font-bold text-[var(--muted)] lg:flex"><ArrowDown size={12} /> 4 ramas · sigue los conectores <ArrowDown size={12} /></div>
                <div className="mt-2 flex items-center justify-center gap-1 text-[10px] font-bold text-[var(--muted)] lg:hidden"><GitBranch size={12} /> 4 ramas abajo</div>
              </div>
              {/* Puntos de conexión */}
              <span aria-hidden="true" className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--ink)] bg-[var(--primary)]" />
              <span aria-hidden="true" className="absolute bottom-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 translate-y-1/2 rounded-full border-2 border-[var(--ink)] bg-[var(--primary)]" />
            </article>

            {/* RAMA 1 — ESTRUCTURA */}
            <article className="rounded-[20px] border-2 border-[var(--ink)] bg-white shadow-[3px_3px_0_var(--ink)] lg:col-start-1 lg:row-start-1">
              <div className="flex items-center gap-2 border-b-2 border-[var(--ink)] bg-[var(--teal-soft)] px-3 py-2">
                <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-[var(--ink)] bg-white"><GitBranch size={14} /></span>
                <div><div className="text-[9px] font-bold tracking-widest">RAMA 1 · ESTRUCTURA</div><h3 className="font-display text-[18px] font-black leading-none">¿De qué está hecha?</h3></div>
              </div>
              <div className="grid grid-cols-2 gap-2 p-2.5">
                <div className="rounded-xl border-2 border-[var(--ink)] bg-[var(--teal-soft)] p-2">
                  <div className="flex items-center gap-1"><Dna size={13} /><strong className="text-[13px] leading-none">Temperamento</strong></div>
                  <span className="mt-1 inline-block rounded-full bg-white px-1.5 py-0.5 text-[9px] font-bold">SE NACE 🧬</span>
                  <p className="mt-1 text-[11px] font-medium leading-snug">Biológico, innato, heredado. Desde el nacimiento.</p>
                  <ul className="mt-1.5 space-y-1 text-[11px] font-medium leading-snug">{["Reactividad emocional", "Energía", "Sociabilidad"].map(x => <li key={x} className="rounded-md border border-[var(--ink)] bg-white px-1.5 py-1">{x}</li>)}</ul>
                </div>
                <div className="rounded-xl border-2 border-[var(--ink)] bg-[var(--violet-soft)] p-2">
                  <div className="flex items-center gap-1"><BookOpen size={13} /><strong className="text-[13px] leading-none">Carácter</strong></div>
                  <span className="mt-1 inline-block rounded-full bg-white px-1.5 py-0.5 text-[9px] font-bold">SE APRENDE 📖</span>
                  <p className="mt-1 text-[11px] font-medium leading-snug">Se construye con experiencia y entorno. Más flexible.</p>
                  <ul className="mt-1.5 space-y-1 text-[11px] font-medium leading-snug">{["Creencias", "Esquemas cognitivos", "Valores"].map(x => <li key={x} className="rounded-md border border-[var(--ink)] bg-white px-1.5 py-1">{x}</li>)}</ul>
                </div>
              </div>
              <p className="mx-2.5 mb-2.5 rounded-lg border border-[var(--ink)] bg-white p-2 text-[11px] font-bold leading-snug">Examen: «biológico y heredado» = <span className="text-[var(--teal)]">TEMPERAMENTO</span>, no carácter.</p>
            </article>

            {/* RAMA 2 — MODELOS */}
            <article className="rounded-[20px] border-2 border-[var(--ink)] bg-white shadow-[3px_3px_0_var(--ink)] lg:col-start-3 lg:row-start-1">
              <div className="flex items-center gap-2 border-b-2 border-[var(--ink)] bg-[var(--blue-soft)] px-3 py-2">
                <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-[var(--ink)] bg-white"><Layers size={14} /></span>
                <div><div className="text-[9px] font-bold tracking-widest">RAMA 2 · MODELOS</div><h3 className="font-display text-[18px] font-black leading-none">Tres formas de explicarla</h3></div>
              </div>
              <div className="space-y-2 p-2.5">
                <div className="rounded-xl border border-[var(--ink)] bg-[var(--amber-soft)] p-2">
                  <p className="text-[10px] font-bold tracking-wider">🏺 HUMORAL · HIPÓCRATES Y GALENO</p>
                  <p className="mt-0.5 text-[11px] font-medium leading-snug">Cuatro humores; su desequilibrio da cada tipo.</p>
                  <div className="mt-1.5 flex flex-wrap gap-1">{["Sanguíneo", "Colérico", "Melancólico", "Flemático"].map(x => <span key={x} className="rounded-full border border-[var(--ink)] bg-white px-2 py-0.5 text-[10px] font-bold">{x}</span>)}</div>
                </div>
                <div className="rounded-xl border border-[var(--ink)] bg-[var(--blue-soft)] p-2">
                  <p className="text-[10px] font-bold tracking-wider">📊 PEN · EYSENCK</p>
                  <p className="mt-0.5 text-[11px] font-medium leading-snug">Rasgos en continuo, no «una cosa u otra».</p>
                  <div className="mt-1.5 flex flex-wrap gap-1">{["Psicoticismo", "Extraversión", "Neuroticismo"].map(x => <span key={x} className="rounded-full border border-[var(--ink)] bg-white px-2 py-0.5 text-[10px] font-bold">{x}</span>)}</div>
                </div>
                <div className="rounded-xl border border-[var(--ink)] bg-white p-2">
                  <p className="text-[10px] font-bold tracking-wider">🌊 CINCO GRANDES · COSTA Y MCCRAE</p>
                  <p className="mt-0.5 text-[11px] font-medium leading-snug">Cinco rasgos amplios y estables.</p>
                  <div className="mt-1.5 flex flex-wrap gap-1">{[["O", "Apertura"], ["C", "Responsabilidad"], ["E", "Extraversión"], ["A", "Amabilidad"], ["N", "Neuroticismo"]].map(([l, n]) => <span key={l} className="flex items-center gap-1 rounded-full border border-[var(--ink)] bg-[var(--blue-soft)] py-0.5 pl-0.5 pr-2"><span className="grid h-5 w-5 place-items-center rounded-full bg-[var(--ink)] font-display text-[11px] font-black text-white">{l}</span><span className="text-[10px] font-bold">{n}</span></span>)}</div>
                </div>
              </div>
            </article>

            {/* RAMA 3 — DESARROLLO */}
            <article className="rounded-[20px] border-2 border-[var(--ink)] bg-white shadow-[3px_3px_0_var(--ink)] lg:col-start-1 lg:row-start-3">
              <div className="flex items-center gap-2 border-b-2 border-[var(--ink)] bg-[var(--amber-soft)] px-3 py-2">
                <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-[var(--ink)] bg-white"><Baby size={14} /></span>
                <div><div className="text-[9px] font-bold tracking-widest">RAMA 3 · DESARROLLO</div><h3 className="font-display text-[18px] font-black leading-none">Cómo se forma</h3></div>
                <span className="ml-auto text-[10px] font-bold">4 PARADAS ↓</span>
              </div>
              <ol className="relative space-y-1.5 p-2.5">
                <span aria-hidden="true" className="absolute bottom-4 left-[22px] top-4 w-0.5 bg-[var(--ink)]" />
                {[
                  ["1", "Infancia temprana", "Temperamento + primeros vínculos de apego.", "👶", "bg-[var(--primary-soft)]"],
                  ["2", "Infancia media", "Entorno familiar, escolar y social; modelos.", "🧒", "bg-[var(--amber-soft)]"],
                  ["3", "Adolescencia", "Búsqueda de identidad, cambios físicos y emocionales.", "🧑", "bg-[var(--violet-soft)]"],
                  ["4", "Adulto", "Consolidación de patrones; sigue flexible.", "🧑‍🎓", "bg-[var(--teal-soft)]"],
                ].map(([n, t, d, e, c]) => (
                  <li key={t} className={`relative flex gap-2 rounded-xl border border-[var(--ink)] p-2 ${c}`}>
                    <span className="z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--ink)] font-display text-[12px] font-black text-white">{n}</span>
                    <div><div className="text-[12px] font-bold leading-tight [overflow-wrap:anywhere]">{e} {t}</div><p className="text-[11px] font-medium leading-snug">{d}</p></div>
                  </li>
                ))}
              </ol>
            </article>

            {/* RAMA 4 — EXAMEN + TRUCO */}
            <article className="overflow-hidden rounded-[20px] border-2 border-[var(--ink)] shadow-[3px_3px_0_var(--ink)] lg:col-start-3 lg:row-start-3">
              <div className="bg-[var(--pink-soft)] p-3">
                <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest"><Target size={14} /> RAMA 4 · CAE EN EXAMEN</div>
                <p className="mt-1.5 rounded-xl border border-[var(--ink)] bg-white p-2 text-[12px] font-medium leading-snug"><b>Test:</b> «¿Qué NO es carácter?» → <b>biológico y heredado</b> (es temperamento).</p>
                <p className="mt-1.5 rounded-xl border border-[var(--ink)] bg-white p-2 text-[12px] font-medium leading-snug"><b>Corta:</b> «Define personalidad y su estructura» (ejercicios 1, 2 y 31).</p>
              </div>
              <div className="bg-[var(--ink)] p-3 text-white">
                <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest"><Lightbulb size={14} className="text-yellow-300" /> TRUCO PARA RECORDAR</div>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-display text-[30px] font-black leading-none tracking-[0.08em]">O<span className="text-yellow-300">C</span>E<span className="text-yellow-300">A</span>N</span>
                  <span className="max-w-[300px] text-[10px] leading-snug text-white/85">Openness · Conscientiousness · Extraversion · Agreeableness · Neuroticism</span>
                </div>
                <p className="mt-2 rounded-xl bg-white/10 p-2 text-[12px] font-bold leading-snug">⚠️ Los 4 «tipos» <span className="text-yellow-300">NO son rasgos</span> de los cinco grandes. No los mezcles.</p>
              </div>
            </article>
          </div>
        </section>

        <footer className="mt-3 flex flex-wrap justify-between gap-2 border-t-2 border-[var(--ink)] pt-3 text-[11px] font-bold text-[var(--muted)]">
          <span>FICHA 2 DE 30 · PERSONALIDAD</span>
          <span>Temperamento + Carácter = Personalidad</span>
        </footer>
      </main>
    </div>
  );
}
