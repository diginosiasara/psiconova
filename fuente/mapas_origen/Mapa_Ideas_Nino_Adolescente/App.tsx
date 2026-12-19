import { Baby, HeartHandshake, MessageCircleHeart, Users, Sparkles, Lock, HandHeart, UserRound, Eye, ArrowRight } from "lucide-react";

export default function App() {
  return (
    <div data-safe-area-inset-root style={{boxSizing:'border-box', paddingTop:'var(--safe-area-inset-top)', minHeight:'100vh', background:'var(--paper)'}} className="overflow-x-clip">
      {/* TOP BAR */}
      <header className="mx-auto max-w-[1180px] px-4 sm:px-6 pt-4 pb-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="chip bg-white px-3 py-1 text-[12px] font-bold tracking-wide">FICHA 4 DE 30</span>
          <span className="chip bg-[var(--sun)] px-3 py-1 text-[12px] font-bold tracking-wide">1 MIN DE LECTURA</span>
        </div>
        <p className="text-[12px] font-bold tracking-[0.18em] uppercase opacity-70">Mapa de ideas · Para estudiar de un vistazo</p>
      </header>

      <main className="mx-auto max-w-[1180px] px-4 sm:px-6 pb-8">
        <div className="text-center pt-2 pb-5 sm:pb-7">
          <p className="text-[13px] font-bold tracking-[0.22em] text-[var(--teal)] mb-2">3 · PSICOLOGÍA</p>
          <h1 className="text-[clamp(2.2rem,6.2vw,4.4rem)] font-black leading-[0.92] [overflow-wrap:anywhere]">
            Psicología del niño<br className="hidden sm:block"/> <span className="italic font-bold text-[var(--coral)]">y del adolescente</span>
          </h1>
          <p className="mt-3 text-[15px] sm:text-[17px] text-[var(--muted)] max-w-[680px] mx-auto leading-snug">Dos edades, dos necesidades. A la izquierda, acompañar. A la derecha, respetar e implicar.</p>
        </div>

        {/* MAP */}
        <section aria-label="Mapa de ideas: psicología del niño y del adolescente" className="map-grid gap-4 sm:gap-5">
          {/* PEDIÁTRICO - LEFT */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="rounded-[22px] border-[2.5px] border-[var(--ink)] bg-[var(--teal)] text-white p-4 sm:p-5 shadow-[6px_6px_0_var(--ink)] flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.2em] opacity-80">RAMA 01</p>
                  <h2 className="text-[clamp(1.8rem,4vw,2.5rem)] mt-1">Pediátrico</h2>
                  <p className="text-[13px] leading-snug opacity-90 mt-1">El niño necesita entender<br/>y no sentirse solo.</p>
                </div>
                <div className="shrink-0 w-[52px] h-[52px] rounded-full bg-white text-[var(--teal)] grid place-items-center border-2 border-[var(--ink)]"><Baby size={28} strokeWidth={2.2}/></div>
              </div>

              <div className="mt-4 space-y-3 sm:space-y-4">
                <article className="node p-4 flex gap-3">
                  <span className="shrink-0 w-9 h-9 rounded-full bg-[var(--teal-soft)] grid place-items-center text-[var(--teal-deep)] font-black text-[13px] border border-[var(--ink)]">0–4</span>
                  <div><h3 className="font-bold text-[17px] leading-tight">Preescolar</h3><p className="text-[14px] leading-snug text-[#3A4A48] mt-1">No comprende causas. Expresa el malestar con <strong>llanto e inquietud</strong>.</p></div>
                </article>

                <article className="node p-4 flex gap-3">
                  <span className="shrink-0 w-9 h-9 rounded-full bg-[var(--sun)] grid place-items-center font-black text-[13px] border border-[var(--ink)]">5+</span>
                  <div><h3 className="font-bold text-[17px] leading-tight">Desde los 5 años</h3><p className="text-[14px] leading-snug text-[#3A4A48] mt-1">Ya comprende <strong>consecuencias</strong>:</p><div className="flex flex-wrap gap-1.5 mt-2"><span className="chip bg-white px-2.5 py-1 text-[12px] font-bold">Malestar</span><span className="chip bg-white px-2.5 py-1 text-[12px] font-bold">Medicinas</span><span className="chip bg-white px-2.5 py-1 text-[12px] font-bold">No ir al colegio</span></div></div>
                </article>

                <article className="node !bg-[var(--teal-soft)] p-4 flex gap-3">
                  <span className="shrink-0 w-10 h-10 rounded-full bg-white grid place-items-center border border-[var(--ink)]"><Users size={20} className="text-[var(--teal-deep)]"/></span>
                  <div><h3 className="font-bold text-[17px] leading-tight">Familia presente, siempre</h3><p className="text-[14px] leading-snug text-[#243A38] mt-1">Evita la <strong>ansiedad por separación</strong>.</p><p className="mt-2 bg-white border border-dashed border-[var(--ink)] rounded-xl px-3 py-2 text-[13px] leading-snug"><strong>Si no puede:</strong> un peluche o juguete familiar.</p></div>
                </article>

                <article className="node p-4 flex gap-3">
                  <span className="shrink-0 w-10 h-10 rounded-full bg-[var(--sun)] grid place-items-center border border-[var(--ink)]"><MessageCircleHeart size={20}/></span>
                  <div><h3 className="font-bold text-[17px] leading-tight">Informar según su comprensión</h3><p className="text-[14px] leading-snug text-[#3A4A48] mt-1">Adaptar el lenguaje a lo que entiende.</p><p className="mt-2 font-bold text-[13px] tracking-wide text-[#A83A1E]">✕ NO MENTIR &nbsp;·&nbsp; ✕ NO OCULTAR</p></div>
                </article>
              </div>
            </div>
          </div>

          {/* CENTER */}
          <div className="order-1 lg:order-2 center-col lg:pt-[72px]">
            <div className="relative mx-auto max-w-[300px] text-center">
              <div className="hidden lg:block absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-[340px] h-[340px] rounded-full border-[2px] dashed border-[var(--ink)] opacity-30 pointer-events-none" />
              <div className="relative mx-auto w-[238px] h-[238px] sm:w-[264px] sm:h-[264px] rounded-full bg-[var(--sun)] border-[3px] border-[var(--ink)] shadow-[7px_7px_0_var(--ink)] grid place-items-center p-6">
                <div>
                  <span className="inline-block bg-white border border-[var(--ink)] rounded-full px-2.5 py-1 text-[10px] font-black tracking-[0.18em]">IDEA CENTRAL</span>
                  <p className="display text-[26px] sm:text-[28px] font-black leading-[0.95] mt-3">Cada edad<br/>siente<br/><span className="italic">distinto.</span></p>
                  <p className="text-[12px] font-bold mt-2 opacity-70">No es un adulto pequeño.</p>
                </div>
              </div>
              <div className="mt-4 flex justify-center gap-2">
                <span className="chip bg-[var(--teal)] text-white px-3 py-1.5 text-[12px] font-bold">← ACOMPAÑAR</span>
                <span className="chip bg-[var(--coral)] text-white px-3 py-1.5 text-[12px] font-bold">RESPETAR →</span>
              </div>
              <p className="lg:hidden mt-3 text-[13px] text-[var(--muted)]">Desliza: primero el niño, después el adolescente.</p>
            </div>
          </div>

          {/* ADOLESCENTE - RIGHT */}
          <div className="order-3">
            <div className="rounded-[22px] border-[2.5px] border-[var(--ink)] bg-[var(--coral)] text-white p-4 sm:p-5 shadow-[6px_6px_0_var(--ink)] flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold tracking-[0.2em] opacity-80">RAMA 02</p>
                <h2 className="text-[clamp(1.8rem,4vw,2.5rem)] mt-1">Adolescente</h2>
                <p className="text-[13px] leading-snug opacity-90 mt-1">Ni niño ni adulto.<br/>Necesita su espacio.</p>
              </div>
              <div className="shrink-0 w-[52px] h-[52px] rounded-full bg-white text-[var(--coral)] grid place-items-center border-2 border-[var(--ink)]"><UserRound size={28} strokeWidth={2.2}/></div>
            </div>

            <div className="mt-4 space-y-3 sm:space-y-4">
              <article className="node p-4 flex gap-3">
                <span className="shrink-0 w-10 h-10 rounded-full bg-[var(--coral-soft)] grid place-items-center border border-[var(--ink)]"><Sparkles size={20} className="text-[var(--coral-deep)]"/></span>
                <div><h3 className="font-bold text-[17px] leading-tight">Atención individualizada</h3><p className="text-[14px] leading-snug text-[#3A4A48] mt-1">Ni niño ni adulto: tratarle como <strong>lo que es</strong>, no como lo que fue.</p></div>
              </article>

              <article className="node p-4 flex gap-3">
                <span className="shrink-0 w-10 h-10 rounded-full bg-[#FFE9A8] grid place-items-center border border-[var(--ink)]"><Lock size={20}/></span>
                <div><h3 className="font-bold text-[17px] leading-tight">Falta de intimidad y de autonomía</h3><p className="text-[14px] leading-snug text-[#3A4A48] mt-1">Siente que pierde <strong>control sobre su vida</strong> y su espacio.</p></div>
              </article>

              <article className="node !bg-[var(--coral-soft)] p-4 flex gap-3">
                <span className="shrink-0 w-10 h-10 rounded-full bg-white grid place-items-center border border-[var(--ink)]"><Eye size={20} className="text-[var(--coral-deep)]"/></span>
                <div><h3 className="font-bold text-[17px] leading-tight">Pudor por los cambios sexuales</h3><p className="text-[14px] leading-snug text-[#4A2A22] mt-1"><strong>Respetar la privacidad.</strong> No exponer, no invadir.</p></div>
              </article>

              <article className="node p-4 flex gap-3">
                <span className="shrink-0 w-10 h-10 rounded-full bg-[var(--teal-soft)] grid place-items-center border border-[var(--ink)]"><HandHeart size={20} className="text-[var(--teal-deep)]"/></span>
                <div><h3 className="font-bold text-[17px] leading-tight">Implicarle en sus cuidados y decisiones</h3><p className="text-[14px] leading-snug text-[#3A4A48] mt-1">Que participe. Que decida <strong>con</strong> el equipo, no solo que obedezca.</p></div>
              </article>

              <article className="node p-4 flex gap-3">
                <span className="shrink-0 w-10 h-10 rounded-full bg-[var(--sun)] grid place-items-center border border-[var(--ink)]"><HeartHandshake size={20}/></span>
                <div><h3 className="font-bold text-[17px] leading-tight">Reforzar logros y sensación de control</h3><p className="text-[14px] leading-snug text-[#3A4A48] mt-1">Reconocer lo que hace bien. Devolverle <strong>control</strong>.</p></div>
              </article>
            </div>
          </div>
        </section>

        {/* BOTTOM STRIP - CONTRAST IN ONE GLANCE */}
        <section className="mt-7 sm:mt-9 border-[2.5px] border-[var(--ink)] rounded-[22px] bg-white shadow-[6px_6px_0_var(--ink)] overflow-hidden">
          <div className="grid md:grid-cols-[1fr_auto_1fr]">
            <div className="p-4 sm:p-5 flex gap-3 items-start">
              <span className="w-9 h-9 shrink-0 rounded-full bg-[var(--teal)] text-white grid place-items-center font-black text-[13px]">NIÑO</span>
              <p className="text-[15px] sm:text-[16px] leading-snug"><strong>Explicar + acompañar.</strong> <span className="text-[var(--muted)]">Familia cerca, verdad adaptada, objeto familiar si no puede estar.</span></p>
            </div>
            <div className="hidden md:grid place-items-center px-2 text-[var(--ink)]"><ArrowRight size={26}/></div>
            <div className="p-4 sm:p-5 flex gap-3 items-start md:border-l-2 md:border-dashed border-[var(--ink)] border-t-2 md:border-t-0 border-dashed md:border-solid">
              <span className="w-9 h-9 shrink-0 rounded-full bg-[var(--coral)] text-white grid place-items-center font-black text-[12px]">ADO</span>
              <p className="text-[15px] sm:text-[16px] leading-snug"><strong>Respetar + implicar.</strong> <span className="text-[var(--muted)]">Privacidad, autonomía, decisiones compartidas y logros reforzados.</span></p>
            </div>
          </div>
        </section>

        <p className="text-center text-[12px] text-[var(--muted)] mt-5 font-medium">Ficha 4 · Psicología del niño y del adolescente — Repasa: ¿qué cambia a los 5 años? ¿qué necesita el adolescente?</p>
      </main>
    </div>
  );
}
