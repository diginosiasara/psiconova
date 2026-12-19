import { useState } from "react";
import { Users, MapPin, Fingerprint, Network, MessageCircle, Crown, Gift, TrendingUp, Star, Clock3, Ban, Handshake, Sprout, ArrowRight, Scale, MousePointerClick } from "lucide-react";

type Branch = "sociedad" | "tioi" | "estatus" | "rol";

const sentences: Record<Branch, string> = {
  sociedad: "Sociedad → personas que conviven bajo normas comunes.",
  tioi: "TIOI → Territorio · Identidad · Organización · Interacción.",
  estatus: "Estatus → la posición que se ocupa.",
  rol: "Rol → la conducta esperada por ese estatus.",
};

const tioi = [
  { letter: "T", name: "Territorio", detail: "recursos · costumbres", icon: MapPin, bg: "#DCEFF0" },
  { letter: "I", name: "Identidad", detail: "símbolos · pertenencia", icon: Fingerprint, bg: "#FFF1B8" },
  { letter: "O", name: "Organización", detail: "funciones · normas", icon: Network, bg: "#FFE6D9" },
  { letter: "I", name: "Interacción", detail: "sin ella, no hay sociedad", icon: MessageCircle, bg: "#DDEAD9" },
];

export default function App() {
  const [selected, setSelected] = useState<Branch>("tioi");
  const active = (id: Branch) => selected === id;
  const branchCls = (id: Branch) => `transition ${active(id) ? "opacity-100" : "opacity-[0.72]"} ${active(id) ? "ring-[3px] ring-[var(--ink)]" : ""}`;

  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)", minHeight: "100vh", background: "var(--paper)" }} className="overflow-x-clip">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;700;800;900&family=Fraunces:opsz,wght@9..144,700;9..144,900&display=swap');`}</style>

      <main className="max-w-[1080px] mx-auto px-3 sm:px-6 pt-3 pb-4">
        <header className="flex flex-wrap items-end justify-between gap-x-3 gap-y-1 px-1">
          <div>
            <p className="text-[11px] font-extrabold tracking-[0.16em] uppercase">Ficha 14 de 30 · 1 min</p>
            <h1 className="font-display text-[clamp(1.65rem,4.8vw,2.7rem)] leading-[0.95] font-black tracking-tight">Sociedad, estatus <span className="italic font-light">y</span> rol</h1>
          </div>
          <p className="flex items-center gap-1 text-[11px] font-extrabold text-[#4A5A5E]"><MousePointerClick size={14} /> Toca un nodo para seguir su rama</p>
        </header>

        {/* MAPA DE CONCEPTO — NODO CENTRAL */}
        <section aria-label="Mapa de concepto" className="mt-3">
          <div className="flex justify-center">
            <button onClick={() => setSelected("sociedad")} className={`relative w-full max-w-[560px] bg-[var(--ink)] text-white border-[2.5px] border-[var(--ink)] rounded-[24px] px-4 py-3 text-left shadow-[4px_4px_0_var(--ink)] ${active("sociedad") ? "ring-[3px] ring-[#D95D39]" : ""}`}>
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-[#FFD95E] text-[#18262B] text-[10px] font-black tracking-[0.14em] px-2 py-0.5 rounded-full border-2 border-[var(--ink)]">NODO CENTRAL</span>
              <span className="flex items-center gap-3">
                <span className="w-11 h-11 shrink-0 rounded-full bg-[#FFD95E] text-[#18262B] grid place-items-center font-black text-xl">S</span>
                <span className="min-w-0">
                  <span className="block font-display font-black text-[clamp(1.35rem,5vw,2rem)] leading-none tracking-tight">SOCIEDAD</span>
                  <span className="mt-1 block text-[12px] sm:text-[13px] font-bold leading-tight [overflow-wrap:anywhere]">Personas · pueblos · naciones que conviven bajo normas comunes</span>
                </span>
              </span>
            </button>
          </div>

          {/* CONECTOR CENTRAL → RAMAS */}
          <div aria-hidden="true" className="hidden sm:block relative h-10 mx-auto max-w-[820px]">
            <div className="absolute left-1/2 top-0 h-4 w-[3px] -translate-x-1/2 bg-[var(--ink)]" />
            <div className="absolute left-[16.66%] right-[16.66%] top-4 h-[3px] bg-[var(--ink)]" />
            <div className="absolute left-[16.66%] top-4 h-6 w-[3px] -translate-x-1/2 bg-[var(--ink)]" />
            <div className="absolute left-1/2 top-4 h-6 w-[3px] -translate-x-1/2 bg-[var(--ink)]" />
            <div className="absolute right-[16.66%] top-4 h-6 w-[3px] translate-x-1/2 bg-[var(--ink)]" />
          </div>
          <div aria-hidden="true" className="sm:hidden mx-auto h-5 w-[3px] bg-[var(--ink)]" />

          {/* RAMAS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 items-start">
            {/* RAMA 1 — TIOI / DEFINICIÓN */}
            <section className={`bg-[#FFF1B8] border-[2.5px] border-[var(--ink)] rounded-[22px] p-2.5 shadow-[3px_3px_0_var(--ink)] ${branchCls("tioi")}`}>
              <button onClick={() => setSelected("tioi")} className="w-full text-left">
                <span className="inline-flex items-center gap-1 bg-[var(--ink)] text-white text-[10px] font-black tracking-[0.12em] px-2 py-1 rounded-full">SE CARACTERIZA POR ↓</span>
                <span className="mt-2 flex items-center justify-between">
                  <span className="font-black text-lg leading-none tracking-[0.08em]">T I O I</span>
                  <span className="w-8 h-8 rounded-full bg-white border-2 border-[var(--ink)] grid place-items-center"><Network size={17} strokeWidth={2.5} /></span>
                </span>
                <span className="mt-1 block text-[11px] font-bold leading-tight">4 rasgos · sin uno, no hay sociedad</span>
              </button>
              <div className="mt-2 space-y-1.5" aria-label="TIOI">
                {tioi.map((item) => (
                  <button key={item.letter + item.name} onClick={() => setSelected("tioi")} className="w-full flex items-center gap-2 bg-white border-2 border-[var(--ink)] rounded-xl px-2 py-1.5 text-left">
                    <span className="w-7 h-7 shrink-0 rounded-full grid place-items-center font-black text-[13px] border-2 border-[var(--ink)]" style={{ background: item.bg }}>{item.letter}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[12px] font-black leading-tight [overflow-wrap:anywhere]">{item.name}</span>
                      <span className="block text-[10px] font-semibold text-[#5B6B6F] leading-tight [overflow-wrap:anywhere]">{item.detail}</span>
                    </span>
                    <item.icon size={15} className="shrink-0" />
                  </button>
                ))}
              </div>
              <p className="mt-2 bg-[#D95D39] text-white text-[10px] font-black rounded-lg px-2 py-1.5 text-center leading-tight">✕ identidad FAMILIAR · NO está en la lista</p>
              <div className="mt-2 border-t-2 border-dashed border-[#18262B]/30 pt-2">
                <p className="text-[10px] font-black tracking-widest flex items-center gap-1"><Scale size={13} /> DUMONT</p>
                <div className="mt-1 grid grid-cols-2 gap-1 text-[11px] font-bold">
                  <span className="bg-white rounded-lg px-1.5 py-1 flex items-center gap-1"><Handshake size={13} />Contrato</span>
                  <span className="bg-white rounded-lg px-1.5 py-1 flex items-center gap-1"><Sprout size={13} />Organismo</span>
                </div>
                <p className="mt-1 text-[10px] font-bold text-[#3E5A5F]">individualista / holista</p>
              </div>
            </section>

            {/* RAMA 2 — ESTATUS */}
            <section className={`bg-[#FFE6D9] border-[2.5px] border-[var(--ink)] rounded-[22px] p-2.5 shadow-[3px_3px_0_var(--ink)] ${branchCls("estatus")}`}>
              <button onClick={() => setSelected("estatus")} className="w-full text-left">
                <span className="inline-flex items-center gap-1 bg-[var(--ink)] text-white text-[10px] font-black tracking-[0.12em] px-2 py-1 rounded-full">SE COMPONE DE ↓</span>
                <span className="mt-2 flex items-center justify-between">
                  <span className="font-black text-base leading-none">ESTATUS <span className="font-light">=</span> POSICIÓN</span>
                  <span className="w-8 h-8 rounded-full bg-white border-2 border-[var(--ink)] grid place-items-center"><Crown size={17} strokeWidth={2.5} /></span>
                </span>
                <span className="mt-1 block text-[11px] font-bold leading-tight">La posición que se ocupa</span>
              </button>
              <div className="mt-2 space-y-1.5">
                <button onClick={() => setSelected("estatus")} className="w-full flex items-center gap-1.5 bg-white border-2 border-[var(--ink)] rounded-xl px-2 py-1.5 text-left text-[12px] font-bold"><Gift size={15} /> Adscrito <span className="font-semibold text-[#5B6B6F]">· heredado</span></button>
                <button onClick={() => setSelected("estatus")} className="w-full flex items-center gap-1.5 bg-white border-2 border-[var(--ink)] rounded-xl px-2 py-1.5 text-left text-[12px] font-bold"><TrendingUp size={15} /> Adquirido <span className="font-semibold text-[#5B6B6F]">· esfuerzo</span></button>
                <button onClick={() => setSelected("estatus")} className="w-full flex items-center gap-1.5 bg-white border-2 border-[var(--ink)] rounded-xl px-2 py-1.5 text-left text-[12px] font-bold"><Star size={15} /> Principal <span className="font-semibold text-[#5B6B6F]">· define identidad</span></button>
              </div>
              <div className="mt-2 bg-white border-2 border-[var(--ink)] rounded-xl p-2">
                <p className="text-[10px] font-black tracking-widest">↳ JERARQUÍA</p>
                <div className="mt-1.5 flex items-end gap-1 h-9" aria-hidden="true">
                  <div className="flex-1 bg-[#D95D39] rounded-t-md h-full"></div>
                  <div className="flex-1 bg-[#E8A81F] rounded-t-md h-[68%]"></div>
                  <div className="flex-1 bg-white border-2 border-[var(--ink)] rounded-t-md h-[38%]"></div>
                </div>
                <p className="mt-1 text-[10px] font-bold leading-tight [overflow-wrap:anywhere]">poder · autoridad · prestigio · fama</p>
              </div>
            </section>

            {/* RAMA 3 — ROL */}
            <section className={`bg-[#DDEAD9] border-[2.5px] border-[var(--ink)] rounded-[22px] p-2.5 shadow-[3px_3px_0_var(--ink)] ${branchCls("rol")}`}>
              <button onClick={() => setSelected("rol")} className="w-full text-left">
                <span className="inline-flex items-center gap-1 bg-[var(--ink)] text-white text-[10px] font-black tracking-[0.12em] px-2 py-1 rounded-full">SE EXPRESA EN ↓</span>
                <span className="mt-2 flex items-center justify-between">
                  <span className="font-black text-base leading-none">ROL <span className="font-light">=</span> CONDUCTA</span>
                  <span className="w-8 h-8 rounded-full bg-white border-2 border-[var(--ink)] grid place-items-center"><Users size={17} strokeWidth={2.5} /></span>
                </span>
                <span className="mt-1 block text-[11px] font-bold leading-tight">Lo esperado por tener un estatus</span>
              </button>
              <div className="mt-2 space-y-1.5">
                <button onClick={() => setSelected("rol")} className="w-full bg-white border-2 border-[var(--ink)] rounded-xl p-2 text-left">
                  <span className="flex items-center gap-1.5 text-[11px] font-black"><Clock3 size={14} /> CONFLICTO</span>
                  <span className="block text-[11px] font-semibold leading-tight mt-0.5">No llego a dos · tiempo / recursos</span>
                </button>
                <button onClick={() => setSelected("rol")} className="w-full bg-white border-2 border-[var(--ink)] rounded-xl p-2 text-left">
                  <span className="flex items-center gap-1.5 text-[11px] font-black"><Ban size={14} /> INCOMPATIBLES</span>
                  <span className="block text-[11px] font-semibold leading-tight mt-0.5">Uno excluye al otro</span>
                  <span className="mt-1 flex items-center gap-1 text-[11px] font-bold [overflow-wrap:anywhere]">sacerdote <Ban size={12} className="text-[#D95D39] shrink-0" /> esposo</span>
                </button>
              </div>
              <div className="mt-2 bg-[#18262B] text-white rounded-xl px-2 py-2 text-center">
                <p className="text-[10px] font-black tracking-widest text-[#FFD95E]">FÓRMULA</p>
                <p className="mt-0.5 text-[12px] font-black leading-tight">Estatus → posición<br />Rol → conducta</p>
              </div>
            </section>
          </div>
        </section>

        <div className="mt-2.5 bg-white border-2 border-[var(--ink)] rounded-full px-3 py-2 flex items-center justify-center gap-2 text-center">
          <ArrowRight size={16} className="shrink-0" />
          <p key={selected} className="text-[13px] sm:text-sm font-extrabold leading-tight [overflow-wrap:anywhere]">{sentences[selected]}</p>
        </div>
        <p className="mt-2 text-center text-[11px] font-bold text-[#4A5A5E]">Centro → ramas → nodos · Estatus → posición · Rol → conducta</p>
      </main>
    </div>
  );
}
