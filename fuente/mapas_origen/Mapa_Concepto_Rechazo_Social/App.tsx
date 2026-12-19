import { useState } from "react";
import { Users, Brain, Globe, AlertTriangle, ArrowDown, Eye, Ban, Clock3, HeartCrack, Zap } from "lucide-react";

type NodeId = "definicion" | "endogenas" | "exogenas" | "consecuencias" | "centro";

const DETAILS: Record<NodeId, { kicker: string; title: string; body: string; bullets: string[]; color: string; bg: string }> = {
  centro: {
    kicker: "CONCEPTO CENTRAL",
    title: "Rechazo social",
    body: "No es un descuido ni un malentendido. Es una exclusión activa: el grupo decide dejar fuera a alguien.",
    bullets: ["Consciente y deliberada", "De las relaciones sociales de un grupo", "Por diferencias de pensamiento, creencias, percepciones o rasgos"],
    color: "#E63A2E", bg: "#FFE9E6",
  },
  definicion: {
    kicker: "SE DEFINE COMO",
    title: "Exclusión consciente y deliberada",
    body: "Una persona queda fuera de las relaciones sociales de un grupo por diferencias de pensamiento, creencias, percepciones o rasgos.",
    bullets: ["Clave: es deliberada, no accidental", "No suele deberse a falta de habilidades sociales"],
    color: "#1E1A16", bg: "#FFFFFF",
  },
  endogenas: {
    kicker: "NACE DENTRO DEL GRUPO",
    title: "Causas endógenas",
    body: "Surgen en la dinámica interna del grupo, en cómo se valora a quien piensa distinto.",
    bullets: ["Entre iguales — típico en el entorno escolar", "Minusvaloración de la opinión del individuo", "Enfrentarse a una mayoría dominante"],
    color: "#0E7C6B", bg: "#E6F5F1",
  },
  exogenas: {
    kicker: "VIENE DE FUERA",
    title: "Causas exógenas",
    body: "Surgen de prejuicios y desigualdades que ya existen fuera del grupo y se trasladan dentro.",
    bullets: ["Prejuicios", "Raza, etnia, orientación o identidad sexual", "Oportunidades económicas o escolares", "Sesgos capacitistas — el racismo es un ejemplo"],
    color: "#5B4BD6", bg: "#ECEAFF",
  },
  consecuencias: {
    kicker: "PROVOCA",
    title: "Consecuencias",
    body: "El daño no se queda en el momento: empieza con malestar y puede cronificarse.",
    bullets: ["Autoestima dañada · autoculpabilización", "Corto plazo: soledad, tristeza, inseguridad", "Largo plazo: psicopatología", "Estrés — puede ser crónico"],
    color: "#E8930C", bg: "#FFF0D6",
  },
};

const ORDER: NodeId[] = ["definicion", "endogenas", "exogenas", "consecuencias"];

export default function App() {
  const [selected, setSelected] = useState<NodeId>("centro");
  const [showKey, setShowKey] = useState(true);
  const d = DETAILS[selected];

  const node = (id: NodeId, icon: React.ReactNode, label: string, sub: string, color: string, bg: string, area: string) => (
    <button
      key={id}
      onClick={() => setSelected(id)}
      aria-pressed={selected === id}
      className={`node-btn text-left rounded-[22px] border-[2.5px] border-[#1E1A16] p-3 sm:p-4 shadow-[4px_4px_0_#1E1A16] ${selected === id ? "node-active" : ""}`}
      style={{ background: bg, gridArea: area }}
    >
      <div className="flex items-center gap-2">
        <span className="w-8 h-8 shrink-0 rounded-full border-2 border-[#1E1A16] flex items-center justify-center bg-white" style={{ color }}>{icon}</span>
        <span className="font-display font-extrabold leading-[1.05] text-[15px] sm:text-[17px] [overflow-wrap:anywhere]">{label}</span>
      </div>
      <p className="mt-2 text-[12.5px] sm:text-[13px] leading-snug text-[#4A443D] [overflow-wrap:anywhere]">{sub}</p>
      <span className="mt-2 inline-block text-[10px] font-bold tracking-[0.12em] uppercase" style={{ color }}>Toca para ver detalle →</span>
    </button>
  );

  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)", minHeight: "100vh", background: "var(--paper)" }} className="overflow-x-clip">
      <main className="max-w-[1120px] mx-auto px-3 sm:px-6 pb-5">
        {/* Top bar */}
        <header className="flex flex-wrap items-center justify-between gap-2 pt-3 sm:pt-4">
          <div className="flex items-center gap-2">
            <span className="bg-[#1E1A16] text-white text-[11px] font-bold tracking-[0.14em] uppercase px-2.5 py-1.5 rounded-full">Ficha 16 de 30</span>
            <span className="bg-white border border-[#1E1A16] text-[11px] font-bold px-2.5 py-1.5 rounded-full">1 min de lectura</span>
          </div>
          <button onClick={() => setShowKey(!showKey)} className="text-[12px] font-bold underline underline-offset-4 decoration-2">
            {showKey ? "Ocultar idea clave" : "Mostrar idea clave"}
          </button>
        </header>

        <div className="mt-3 sm:mt-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h1 className="font-display font-black leading-[0.92] text-[clamp(2.6rem,7vw,5.2rem)] tracking-tight">Rechazo<br className="sm:hidden" /> social</h1>
            <p className="mt-2 text-[13px] sm:text-[15px] font-medium text-[#4A443D] max-w-[560px] [overflow-wrap:anywhere]">Exclusión deliberada de un grupo. <strong className="text-[#1E1A16]">No es falta de habilidades sociales.</strong></p>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-[11px] font-bold">
            <span className="bg-[#E6F5F1] border border-[#1E1A16] px-2 py-1 rounded-full">DENTRO · Endógenas</span>
            <span className="bg-[#ECEAFF] border border-[#1E1A16] px-2 py-1 rounded-full">FUERA · Exógenas</span>
            <span className="bg-[#FFF0D6] border border-[#1E1A16] px-2 py-1 rounded-full">EFECTO · Consecuencias</span>
          </div>
        </div>

        {showKey && (
          <div className="mt-3 sm:mt-4 bg-[#1E1A16] text-white rounded-[18px] px-3 py-2.5 sm:px-4 flex items-center gap-3">
            <Ban className="w-5 h-5 shrink-0 text-[#FF6B60]" aria-hidden />
            <p className="text-[13px] sm:text-[14px] leading-snug [overflow-wrap:anywhere]"><strong>Para el examen:</strong> el grupo excluye <span className="underline decoration-[#FF6B60] decoration-2 underline-offset-4">a propósito</span> — por ser diferente, no por no saber relacionarse.</p>
          </div>
        )}

        {/* CONCEPT MAP */}
        <section aria-label="Mapa de conceptos: rechazo social" className="mt-3 sm:mt-4">
          <div
            className="map-grid grid gap-3 sm:gap-4 bg-[#FFFDF8] border-[2.5px] border-[#1E1A16] rounded-[26px] p-3 sm:p-5 shadow-[6px_6px_0_#1E1A16]"
            style={{ gridTemplateColumns: "1fr 1.05fr 1fr", gridTemplateAreas: `". def ." "endo center exo" ". cons ."` }}
          >
            {/* Definición */}
            {node("definicion", <Eye className="w-4 h-4" />, "¿Qué es?", "Exclusión consciente y deliberada", "#1E1A16", "#FFFFFF", "def")}

            {/* Endógenas */}
            {node("endogenas", <Users className="w-4 h-4" />, "Causas endógenas", "Entre iguales · opinión minusvalorada · mayoría dominante", "#0E7C6B", "#E6F5F1", "endo")}

            {/* CENTRO */}
            <button
              onClick={() => setSelected("centro")}
              aria-pressed={selected === "centro"}
              className={`node-btn relative rounded-full border-[3px] border-[#1E1A16] bg-[#E63A2E] text-white flex flex-col items-center justify-center text-center px-4 py-6 sm:py-8 shadow-[6px_6px_0_#1E1A16] ${selected === "centro" ? "node-active" : ""}`}
              style={{ gridArea: "center", minHeight: 148 }}
            >
              <span className="text-[10px] font-bold tracking-[0.18em] uppercase opacity-90">Concepto central</span>
              <span className="font-display font-black leading-[0.95] text-[clamp(1.7rem,4vw,2.6rem)] mt-1">RECHAZO<br />SOCIAL</span>
              <span className="mt-2 text-[11px] sm:text-[12px] font-medium bg-black/25 rounded-full px-2.5 py-1">El grupo deja fuera · a propósito</span>
            </button>

            {/* Exógenas */}
            {node("exogenas", <Globe className="w-4 h-4" />, "Causas exógenas", "Prejuicios · desigualdad · sesgos capacitistas", "#5B4BD6", "#ECEAFF", "exo")}

            {/* Consecuencias */}
            {node("consecuencias", <AlertTriangle className="w-4 h-4" />, "Consecuencias", "Autoestima · soledad · estrés crónico", "#B96A00", "#FFF0D6", "cons")}

            {/* Link words - visible on desktop between rows */}
            <div className="hidden sm:flex col-span-3 items-center justify-center gap-2 -my-1" aria-hidden>
              <span className="text-[10px] font-bold tracking-widest uppercase bg-white border border-[#1E1A16] rounded-full px-2 py-0.5">se define como ↑</span>
              <span className="text-[10px] font-bold tracking-widest uppercase bg-white border border-[#1E1A16] rounded-full px-2 py-0.5">nace dentro ← → viene de fuera</span>
              <span className="text-[10px] font-bold tracking-widest uppercase bg-white border border-[#1E1A16] rounded-full px-2 py-0.5">provoca ↓</span>
            </div>
          </div>

          {/* Mobile linking words */}
          <p className="sm:hidden text-center text-[11px] font-bold mt-2 text-[#6B6259]">SE DEFINE COMO · NACE DENTRO · VIENE DE FUERA · PROVOCA</p>
        </section>

        {/* DETAIL + TIMELINE */}
        <div className="mt-3 sm:mt-4 grid lg:grid-cols-[1.25fr_1fr] gap-3 sm:gap-4 items-start">
          {/* Detail panel */}
          <section aria-live="polite" className="bg-white border-[2.5px] border-[#1E1A16] rounded-[22px] p-4 sm:p-5 shadow-[5px_5px_0_#1E1A16]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold tracking-[0.16em] uppercase" style={{ color: d.color }}>{d.kicker}</span>
              <span className="text-[11px] font-bold text-[#6B6259]">{ORDER.indexOf(selected) + 1 >= 0 && selected !== "centro" ? `${ORDER.indexOf(selected) + 1} / 4` : "Centro"}</span>
            </div>
            <h2 className="font-display font-black text-[clamp(1.5rem,4vw,2.2rem)] leading-[1.02] mt-1 [overflow-wrap:anywhere]">{d.title}</h2>
            <p className="detail-text mt-2 text-[14px] sm:text-[15px] leading-relaxed text-[#3E3832]">{d.body}</p>
            <ul className="mt-3 space-y-2">
              {d.bullets.map((b) => (
                <li key={b} className="flex gap-2.5 items-start text-[13.5px] sm:text-[14px] leading-snug [overflow-wrap:anywhere]">
                  <span className="mt-0.5 w-5 h-5 shrink-0 rounded-full flex items-center justify-center text-white text-[12px] font-black" style={{ background: d.color }}>✓</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {ORDER.map((id) => (
                <button key={id} onClick={() => setSelected(id)} className={`text-[12px] font-bold px-3 py-1.5 rounded-full border-2 border-[#1E1A16] ${selected === id ? "bg-[#1E1A16] text-white" : "bg-white"}`}>
                  {DETAILS[id].title}
                </button>
              ))}
            </div>
          </section>

          {/* Consequence timeline */}
          <section className="bg-[#1E1A16] text-white rounded-[22px] p-4 sm:p-5 shadow-[5px_5px_0_#E63A2E]">
            <div className="flex items-center gap-2">
              <HeartCrack className="w-5 h-5 text-[#FF6B60]" aria-hidden />
              <h2 className="font-display font-black text-[19px] sm:text-[21px] leading-none">Cómo escala el daño</h2>
            </div>
            <div className="mt-4 space-y-0">
              <div className="flex gap-3">
                <div className="flex flex-col items-center"><span className="w-3 h-3 rounded-full bg-[#FFD166] shrink-0 mt-1" /><span className="w-[2px] flex-1 bg-white/25 my-1" /></div>
                <div className="pb-4"><p className="font-bold text-[13px] flex items-center gap-1.5"><Clock3 className="w-3.5 h-3.5" /> CORTO PLAZO</p><p className="text-[13px] text-white/85 leading-snug mt-0.5 [overflow-wrap:anywhere]">Soledad, tristeza, inseguridad.</p></div>
              </div>
              <div className="flex gap-3">
                <div className="flex flex-col items-center"><span className="w-3 h-3 rounded-full bg-[#FF6B60] shrink-0 mt-1" /><span className="w-[2px] flex-1 bg-white/25 my-1" /></div>
                <div className="pb-4"><p className="font-bold text-[13px] flex items-center gap-1.5"><Brain className="w-3.5 h-3.5" /> AUTOESTIMA</p><p className="text-[13px] text-white/85 leading-snug mt-0.5 [overflow-wrap:anywhere]">Dañada — y la persona se culpa a sí misma.</p></div>
              </div>
              <div className="flex gap-3">
                <div className="flex flex-col items-center"><span className="w-3 h-3 rounded-full bg-[#E63A2E] shrink-0 mt-1" /></div>
                <div><p className="font-bold text-[13px] flex items-center gap-1.5"><Zap className="w-3.5 h-3.5" /> LARGO PLAZO</p><p className="text-[13px] text-white/85 leading-snug mt-0.5 [overflow-wrap:anywhere]">Psicopatología. Estrés que puede hacerse crónico.</p></div>
              </div>
            </div>
            <div className="mt-4 bg-white/10 rounded-xl px-3 py-2.5 flex items-center gap-2">
              <ArrowDown className="w-4 h-4 shrink-0 text-[#FFD166]" aria-hidden />
              <p className="text-[12.5px] leading-snug [overflow-wrap:anywhere]">Lee el mapa en círculo: <strong>causa → exclusión → consecuencia.</strong></p>
            </div>
          </section>
        </div>

        <footer className="mt-4 flex flex-wrap justify-between gap-2 text-[11px] font-bold text-[#6B6259] pb-1">
          <span>Ficha 16 de 30 · Rechazo social</span>
          <span>Toca cada nodo para estudiar sin scroll largo.</span>
        </footer>
      </main>
    </div>
  );
}
