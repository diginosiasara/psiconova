import { useState } from "react";
import { Ear, MessageCircleQuestion, Repeat, Wind, ShieldCheck, HeartHandshake, MessageCircleHeart, Info, Lightbulb, HandHeart, Quote, Target, Sparkles, Check } from "lucide-react";

type Branch = "todas" | "definicion" | "funcion" | "habilidades" | "examen";

const funciones = [
  { icon: MessageCircleHeart, title: "Cómodo", text: "Expresar sentimientos y emociones" },
  { icon: Ear, title: "Comprendido", text: "En sus vivencias de la enfermedad" },
  { icon: Info, title: "Informado", text: "Información adecuada y expectativas realistas" },
  { icon: Lightbulb, title: "Consciente", text: "De sus recursos de afrontamiento, internos y externos" },
  { icon: HandHeart, title: "Apoyado", text: "Apoyo personal y profesional del personal sanitario" },
];

const habilidades = [
  { icon: Ear, name: "Escucha activa", desc: "Atención al relato para que se sienta escuchado.", tags: "Frases de interés · asentir · postura · proximidad" },
  { icon: MessageCircleQuestion, name: "Clarificación", desc: "Pregunta concreta para aclarar un aspecto del discurso.", tags: "Muestra interés" },
  { icon: Repeat, name: "Paráfrasis", desc: "Devolver el mensaje con otras palabras.", tags: "Asegura la comprensión" },
  { icon: Wind, name: "Respiración abdominal", desc: "Desactivación fisiológica.", tags: "Respiraciones profundas y pausadas llenando el abdomen" },
  { icon: ShieldCheck, name: "Validación emocional", desc: "Normalizar y validar sin evitar ni juzgar.", tags: "Ventilación emocional" },
];

const filters: { id: Branch; label: string; color: string }[] = [
  { id: "todas", label: "Todo el mapa", color: "#1E2A26" },
  { id: "definicion", label: "Definición", color: "#E58A00" },
  { id: "funcion", label: "Función", color: "#0E9A86" },
  { id: "habilidades", label: "Habilidades", color: "#7C5CD6" },
  { id: "examen", label: "Examen", color: "#E85D3F" },
];

export default function App() {
  const [focus, setFocus] = useState<Branch>("todas");
  const dim = (id: Branch) => focus !== "todas" && focus !== id ? "opacity-35 saturate-50 scale-[0.98]" : "opacity-100";
  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)", minHeight: "100vh", background: "var(--paper)" }} className="overflow-x-clip">
      <div className="mx-auto max-w-[1240px] px-3 pb-8 sm:px-5 sm:pb-10">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-3 pt-4 sm:pt-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#1E2A26] px-3 py-1.5 text-[11px] font-black tracking-[0.14em] text-white uppercase">Ficha 7 de 30</span>
            <span className="rounded-full border border-[#1E2A26]/15 bg-white px-3 py-1.5 text-[11px] font-extrabold tracking-wide text-[#1E2A26]">1 min de lectura · Mapa mental</span>
          </div>
          <span className="hidden items-center gap-1.5 text-[12px] font-extrabold text-[#6B7A74] sm:flex"><Sparkles size={15} /> Lee por colores: centro → ramas → palabras clave</span>
        </header>

        <div className="mt-4 flex flex-col gap-2 sm:mt-5">
          <p className="text-[13px] font-black tracking-[0.18em] text-[#E85D3F] uppercase">6. La relación de ayuda</p>
          <h1 className="font-display text-[clamp(2.4rem,6vw,4.4rem)] leading-[0.92] font-black tracking-tight [overflow-wrap:anywhere]">La relación<br className="sm:hidden" /> de ayuda</h1>
          <p className="max-w-[760px] text-[15px] leading-snug font-bold text-[#4A5A54] sm:text-[17px]">Ayudar no es dar respuestas: es que la persona <span className="text-[#1E2A26] underline decoration-[#FFB020] decoration-[3px] underline-offset-4">se vea mejor</span> y <span className="text-[#1E2A26] underline decoration-[#0E9A86] decoration-[3px] underline-offset-4">use lo que ya tiene</span>.</p>
        </div>

        {/* Focus filter */}
        <nav aria-label="Enfocar una rama del mapa" className="mt-5 flex flex-wrap gap-2">
          {filters.map((f) => {
            const active = focus === f.id;
            return (
              <button key={f.id} onClick={() => setFocus(f.id)} aria-pressed={active} className={`flex items-center gap-2 rounded-full border-2 px-3.5 py-2 text-[13px] font-black transition-all ${active ? "text-white shadow-md" : "bg-white text-[#1E2A26] hover:-translate-y-0.5"}`} style={active ? { background: f.color, borderColor: f.color } : { borderColor: "#1E2A261A" }}>
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: active ? "#fff" : f.color }} />{f.label}{active && <Check size={14} />}
              </button>
            );
          })}
        </nav>

        {/* MAP */}
        <main className="mt-4 rounded-[28px] border border-[#1E2A26]/10 bg-[#FFFDF7] p-3 shadow-[0_18px_50px_rgba(30,42,38,0.08)] sm:p-5">
          <div className="map-grid">
            {/* CENTRO */}
            <section aria-label="Centro del mapa" className="centro flex items-center justify-center" style={{ gridArea: "centro" }}>
              <div className="relative flex aspect-square w-full max-w-[300px] items-center justify-center rounded-full bg-[#1E2A26] p-5 text-center text-white shadow-[0_16px_30px_rgba(30,42,38,0.28)] ring-8 ring-[#FFB020]/25 sm:max-w-[290px]">
                <div className="absolute inset-3 rounded-full border border-dashed border-white/30" />
                <div className="relative">
                  <HeartHandshake className="mx-auto mb-2" size={30} color="#FFB020" />
                  <p className="font-display text-[clamp(1.5rem,5vw,1.9rem)] leading-[0.95] font-black">LA RELACIÓN<br />DE AYUDA</p>
                  <p className="mx-auto mt-3 max-w-[210px] text-[12px] leading-snug font-bold text-white/85 [overflow-wrap:anywhere]">Que el ayudado se perciba mejor + exprese sus recursos latentes</p>
                  <p className="mt-3 inline-block rounded-full bg-[#FFB020] px-2.5 py-1 text-[10px] font-black tracking-widest text-[#1E2A26] uppercase">Usar → más funcional</p>
                </div>
              </div>
            </section>

            {/* DEFINICIÓN */}
            <section aria-label="Definición" className={`transition-all ${dim("definicion")}`} style={{ gridArea: "definicion" }}>
              <div className="flex h-full flex-col gap-3 rounded-[22px] border-2 border-[#FFB020] bg-[#FFF3D6] p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5">
                <div className="flex shrink-0 items-center gap-2">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFB020] text-[#1E2A26]"><Quote size={22} /></span>
                  <div><p className="text-[11px] font-black tracking-[0.16em] text-[#9A5A00] uppercase">Rama 1 · Rogers</p><h2 className="font-display text-[22px] leading-none font-black">Definición</h2></div>
                </div>
                <p className="text-[15px] leading-snug font-bold text-[#2B2110] [overflow-wrap:anywhere] sm:text-[16px]">El ayudante trata de <b>aumentar la percepción de sí mismo</b> del ayudado y favorecer la <b>expresión de sus recursos latentes</b> para un <b>uso más funcional</b>.</p>
                <div className="hidden shrink-0 gap-2 sm:flex"><span className="rounded-full bg-white px-3 py-1.5 text-[12px] font-black">PERCIBIRSE</span><span className="self-center font-black">→</span><span className="rounded-full bg-white px-3 py-1.5 text-[12px] font-black">EXPRESAR</span><span className="self-center font-black">→</span><span className="rounded-full bg-[#1E2A26] px-3 py-1.5 text-[12px] font-black text-white">USAR</span></div>
              </div>
            </section>

            {/* FUNCIÓN */}
            <section aria-label="Función: que el paciente" className={`transition-all ${dim("funcion")}`} style={{ gridArea: "funcion" }}>
              <div className="flex h-full flex-col rounded-[22px] border-2 border-[#0E9A86] bg-[#DFF7F1] p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <div><p className="text-[11px] font-black tracking-[0.16em] text-[#0E7A6B] uppercase">Rama 2 · Función</p><h2 className="font-display text-[24px] leading-tight font-black">Que el paciente…</h2></div>
                  <span className="rounded-full bg-[#0E9A86] px-2.5 py-1 text-[11px] font-black text-white">5 efectos</span>
                </div>
                <ol className="mt-4 flex flex-col gap-2.5">
                  {funciones.map((f, i) => (
                    <li key={f.title} className="flex items-start gap-3 rounded-2xl bg-white p-2.5 shadow-sm">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0E9A86] text-white"><f.icon size={18} /></span>
                      <div className="min-w-0"><p className="text-[14px] leading-tight font-black [overflow-wrap:anywhere]"><span className="mr-1 text-[#0E9A86]">{i + 1}.</span>{f.title}</p><p className="text-[13px] leading-snug font-bold text-[#43544E] [overflow-wrap:anywhere]">{f.text}</p></div>
                    </li>
                  ))}
                </ol>
                <p className="mt-3 rounded-xl bg-[#0E9A86]/10 px-3 py-2 text-center text-[12px] font-black tracking-wide text-[#0A6A5E]">CÓMODO → COMPRENDIDO → INFORMADO → CONSCIENTE → APOYADO</p>
              </div>
            </section>

            {/* HABILIDADES */}
            <section aria-label="Habilidades" className={`transition-all ${dim("habilidades")}`} style={{ gridArea: "habilidades" }}>
              <div className="flex h-full flex-col rounded-[22px] border-2 border-[#7C5CD6] bg-[#EDE8FF] p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <div><p className="text-[11px] font-black tracking-[0.16em] text-[#5B3CB5] uppercase">Rama 3 · Cómo se hace</p><h2 className="font-display text-[24px] leading-tight font-black">5 habilidades</h2></div>
                  <span className="rounded-full bg-[#7C5CD6] px-2.5 py-1 text-[11px] font-black text-white">En consulta</span>
                </div>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {habilidades.map((h, i) => (
                    <li key={h.name} className="rounded-2xl bg-white p-3 shadow-sm">
                      <div className="flex items-center gap-2.5"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#7C5CD6] text-white"><h.icon size={17} /></span><p className="text-[14px] leading-tight font-black [overflow-wrap:anywhere]">{i + 1}. {h.name}</p></div>
                      <p className="mt-1.5 text-[13px] leading-snug font-bold text-[#4A435A] [overflow-wrap:anywhere]">{h.desc}</p>
                      <p className="mt-1.5 inline-block rounded-full bg-[#EDE8FF] px-2.5 py-1 text-[11px] font-extrabold text-[#5B3CB5] [overflow-wrap:anywhere]">{h.tags}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* EXAMEN */}
            <section aria-label="Cae en examen" className={`transition-all ${dim("examen")}`} style={{ gridArea: "examen" }}>
              <div className="flex flex-col items-start gap-3 rounded-[22px] bg-[#E85D3F] p-4 text-white sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div className="flex items-start gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-[#E85D3F]"><Target size={22} /></span><div><p className="text-[11px] font-black tracking-[0.16em] text-white/80 uppercase">Rama 4 · Cae en examen</p><h2 className="font-display text-[22px] leading-tight font-black">Preguntas cortas</h2><p className="text-[14px] font-bold text-white/95 [overflow-wrap:anywhere]">Funciones y componentes de la relación de ayuda.</p></div></div>
                <div className="flex flex-wrap gap-2"><span className="rounded-full bg-white px-4 py-2 text-[13px] font-black text-[#1E2A26]">Ejercicio 37</span><span className="rounded-full bg-[#1E2A26] px-4 py-2 text-[13px] font-black text-white">Ejercicio 38</span></div>
              </div>
            </section>
          </div>

          <p className="mt-4 text-center text-[12px] font-bold text-[#6B7A74]">Truco de repaso: <b className="text-[#1E2A26]">Escucha → Clarifica → Parafrasea → Respira → Valida.</b> Si el paciente se siente cómodo, comprendido e informado, ya está ayudando.</p>
        </main>
      </div>
    </div>
  );
}
