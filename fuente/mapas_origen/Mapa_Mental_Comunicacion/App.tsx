import { useState } from "react";
import { ArrowDown, Eye, Hand, MessageCircle, Volume2, Ruler, Sparkles, AlertTriangle, BookOpen, Repeat, XCircle, Replace, Plus, Zap, ListOrdered, MousePointerClick } from "lucide-react";

type Branch = "all" | "axiomas" | "lenguaje" | "relaciones" | "practica";

const axioms = [
  { letter:"A", title:"No es posible no comunicar", detail:"Toda conducta transmite información, incluso el silencio.", color:"#FF5A4E" },
  { letter:"B", title:"Contenido y relación", detail:"El mensaje y cómo debe interpretarse; la relación entre emisor y receptor.", color:"#2B7FFF" },
  { letter:"C", title:"Secuencias comunicacionales", detail:"Quién lleva la iniciativa, el ritmo, el dominio o la sumisión.", color:"#FFB800" },
  { letter:"D", title:"Simétrica o complementaria", detail:"Entre iguales vs. con jerarquía (dominio–sumisión).", color:"#7A5CFF" },
  { letter:"E", title:"Verbal y no verbal", detail:"Palabras (digital) y gestos, posturas, expresiones (analógica).", color:"#0E9A8B" },
  { letter:"F", title:"Importa lo que entiende el receptor", detail:"El emisor debe ser claro y asegurarse de que se ha comprendido.", color:"#FF6FAE" },
];

const relations = [
  { name:"Repetición", does:"Dice lo mismo que las palabras", ex:"«Hace frío» y tiembla", icon:Repeat, color:"#0E9A8B" },
  { name:"Contradicción", does:"Dice lo opuesto", ex:"«Estoy tranquila» y se muerde las uñas", icon:XCircle, color:"#FF5A4E" },
  { name:"Sustitución", does:"Reemplaza palabras", ex:"Mira al culpable", icon:Replace, color:"#2B7FFF" },
  { name:"Complementación", does:"Añade información", ex:"«Me duele» y se toca el brazo", icon:Plus, color:"#FFB800" },
  { name:"Acentuación", does:"Enfatiza", ex:"Alza las manos enfadado", icon:Zap, color:"#7A5CFF" },
  { name:"Regulación", does:"Controla turnos", ex:"Levantar la mano y asentir", icon:ListOrdered, color:"#1F9D55" },
];

const distances = [
  { name:"Íntima", range:"0–45 cm", w:"12%", color:"#FF5A4E" },
  { name:"Personal", range:"45 cm–1,20 m", w:"28%", color:"#FFB800" },
  { name:"Social", range:"1,20–3,50 m", w:"36%", color:"#2B7FFF" },
  { name:"Pública", range:"> 3,50 m", w:"24%", color:"#7A5CFF" },
];

function Link({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center py-1" aria-hidden="true">
      <span className="block h-4 w-[3px] bg-black" />
      <span className="rounded-full border-2 border-black bg-[#FFB800] px-3 py-0.5 text-[11px] sm:text-xs font-black tracking-wide uppercase shadow-[2px_2px_0_#17171A]">{children}</span>
      <span className="block h-4 w-[3px] bg-black" />
    </div>
  );
}

function SmallLink({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-1 py-1.5" aria-hidden="true">
      <span className="h-[2px] w-4 bg-black" />
      <span className="rounded-full bg-white border-2 border-black px-2 py-0.5 text-[10px] font-black uppercase tracking-wide">{children}</span>
      <span className="h-[2px] w-4 bg-black" />
    </div>
  );
}

export default function App(){
  const [active, setActive] = useState<Branch>("all");
  const dim = (branch: Branch) => active !== "all" && active !== branch ? "opacity-40 saturate-50" : "opacity-100";
  const isActive = (branch: Branch) => active === branch;

  return (
    <div data-safe-area-inset-root style={{boxSizing:"border-box", paddingTop:"var(--safe-area-inset-top)", minHeight:"100vh", background:"var(--paper)"}} className="overflow-x-clip">
      <main className="mx-auto max-w-[1240px] px-3 pb-8 sm:px-5 sm:pb-10">
        <header className="flex flex-wrap items-end justify-between gap-3 pt-4 sm:pt-6">
          <div>
            <p className="text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase">Ficha 9 de 30 · 1 min de lectura</p>
            <h1 className="font-display text-[clamp(2.6rem,7vw,4.8rem)] leading-[0.92] font-black tracking-tight mt-2">La<br className="sm:hidden"/> comunicación</h1>
          </div>
          <div className="flex items-center gap-2 rounded-full border-2 border-black bg-white px-3 py-1.5 text-xs sm:text-sm font-bold shadow-[3px_3px_0_#17171A]">
            <MessageCircle size={17} /> Mapa conceptual · lee las flechas
          </div>
        </header>

        {/* CONTROLS */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold"><MousePointerClick size={16} /> Toca una rama para enfocarla:</span>
          {([
            ["all","Ver todo el mapa"],
            ["axiomas","Axiomas"],
            ["lenguaje","Verbal / no verbal"],
            ["relaciones","Relación verbal–no verbal"],
            ["practica","Práctica y examen"],
          ] as [Branch,string][]).map(([id,label])=>(
            <button key={id} onClick={()=>setActive(id)} aria-pressed={active===id} className={`rounded-full border-2 border-black px-3 py-1.5 text-xs sm:text-sm font-bold shadow-[2px_2px_0_#17171A] transition ${active===id ? "bg-black text-white" : "bg-white hover:bg-[#FFF3D6]"}`}>{label}</button>
          ))}
        </div>
        <p className="mt-2 text-[13px] sm:text-sm font-medium text-zinc-700">Las etiquetas amarillas sobre las líneas son las palabras de enlace: dicen <b>cómo</b> se conecta cada concepto con el siguiente.</p>

        {/* ===== MAPA CONCEPTUAL ===== */}
        <section aria-label="Mapa conceptual de la comunicación" className="mt-4 rounded-[28px] border-[3px] border-black bg-white/60 p-3 sm:p-5 shadow-[6px_6px_0_#17171A]">
          {/* NODO CENTRAL */}
          <div className="flex flex-col items-center">
            <div className="w-full max-w-[620px] rounded-[28px] border-[3px] border-black bg-[#17171A] text-white text-center px-4 py-5 sm:py-6 shadow-[5px_5px_0_#FFB800]">
              <p className="text-[11px] tracking-[0.22em] font-bold text-[#FFB800]">CONCEPTO CENTRAL</p>
              <p className="font-display font-black text-[clamp(1.9rem,5vw,3.2rem)] leading-[0.95] mt-1">LA COMUNICACIÓN</p>
              <div className="mt-4 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1 sm:gap-2 max-w-[520px] mx-auto">
                <div className="rounded-xl bg-[#FF5A4E] px-1 py-2"><p className="text-[9px] sm:text-[10px] tracking-widest font-bold">EMISOR</p><p className="font-display font-black text-sm sm:text-lg leading-tight">transmite</p></div>
                <span aria-hidden="true" className="font-black">→</span>
                <div className="rounded-xl bg-[#FFB800] text-black px-1 py-2 border-2 border-white"><p className="text-[9px] sm:text-[10px] tracking-widest font-bold">MENSAJE</p><p className="font-display font-black text-sm sm:text-lg leading-tight">idea</p></div>
                <span aria-hidden="true" className="font-black">→</span>
                <div className="rounded-xl bg-[#2B7FFF] px-1 py-2"><p className="text-[9px] sm:text-[10px] tracking-widest font-bold">RECEPTOR</p><p className="font-display font-black text-sm sm:text-lg leading-tight">recibe</p></div>
              </div>
            </div>
          </div>

          <Link>es</Link>

          {/* DEFINICIÓN */}
          <div className="flex justify-center">
            <article className="w-full max-w-[720px] rounded-[24px] border-[3px] border-black bg-white p-4 sm:p-5 text-center shadow-[4px_4px_0_#17171A]">
              <p className="font-display font-black text-lg sm:text-xl">DEFINICIÓN</p>
              <p className="word text-[15px] sm:text-[18px] leading-snug font-medium mt-1">Proceso de <b>intercambio de información</b> entre <b>al menos dos personas</b>: un emisor transmite una idea o mensaje y un receptor lo recibe; es una <b>interacción dentro de una relación social</b>.</p>
            </article>
          </div>

          {/* SPINE */}
          <div className="flex flex-col items-center" aria-hidden="true">
            <span className="block h-4 w-[3px] bg-black" />
            <span className="hidden md:block h-[3px] w-[66.6%] bg-black rounded-full" />
            <span className="md:hidden block h-4 w-[3px] bg-black" />
          </div>

          {/* TRES RAMAS PRINCIPALES */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-4 items-start">
            {/* RAMA AXIOMAS */}
            <div className={`transition ${dim("axiomas")}`}>
              <div className="hidden md:flex flex-col items-center" aria-hidden="true"><span className="block h-5 w-[3px] bg-black" /><ArrowDown size={16} /></div>
              <button onClick={()=>setActive(isActive("axiomas") ? "all" : "axiomas")} aria-pressed={isActive("axiomas")} className={`w-full text-left rounded-[22px] border-[3px] border-black p-4 shadow-[4px_4px_0_#17171A] transition ${isActive("axiomas") ? "bg-[#FF5A4E] text-white" : "bg-[#FFE9E7]"}`}>
                <span className="inline-block rounded-full bg-[#FF5A4E] text-white border-2 border-black px-2.5 py-0.5 text-[11px] font-black tracking-widest">RAMA 1</span>
                <span className="block font-display font-black text-[clamp(1.3rem,2.5vw,1.7rem)] leading-none mt-2">Se rige por</span>
                <span className="block font-display font-black text-xl mt-1">6 AXIOMAS · WATZLAWICK</span>
              </button>
              <Link>son</Link>
              <div className="space-y-2.5">
                {axioms.map(a=>(
                  <article key={a.letter} className="rounded-2xl border-2 border-black bg-white p-3 flex gap-3 shadow-[3px_3px_0_#17171A]">
                    <span className="shrink-0 w-10 h-10 rounded-full grid place-items-center font-display font-black text-xl text-white border-2 border-black" style={{background:a.color}}>{a.letter}</span>
                    <div className="min-w-0"><h3 className="word font-bold leading-tight text-[14px] sm:text-[15px]">{a.title}</h3><p className="word text-[12.5px] sm:text-[13px] leading-snug mt-0.5 text-zinc-700">{a.detail}</p></div>
                  </article>
                ))}
              </div>
            </div>

            {/* RAMA VERBAL / NO VERBAL */}
            <div className={`transition ${dim("lenguaje")}`}>
              <div className="hidden md:flex flex-col items-center" aria-hidden="true"><span className="block h-5 w-[3px] bg-black" /><ArrowDown size={16} /></div>
              <button onClick={()=>setActive(isActive("lenguaje") ? "all" : "lenguaje")} aria-pressed={isActive("lenguaje")} className={`w-full text-left rounded-[22px] border-[3px] border-black p-4 shadow-[4px_4px_0_#17171A] transition ${isActive("lenguaje") ? "bg-[#0E9A8B] text-white" : "bg-[#E6FFF7]"}`}>
                <span className="inline-block rounded-full bg-[#0E9A8B] text-white border-2 border-black px-2.5 py-0.5 text-[11px] font-black tracking-widest">RAMA 2</span>
                <span className="block font-display font-black text-[clamp(1.3rem,2.5vw,1.7rem)] leading-none mt-2">Se divide en</span>
                <span className="block font-display font-black text-xl mt-1">VERBAL <span className="text-[#FF5A4E]">/</span> NO VERBAL</span>
              </button>
              <Link>incluye</Link>
              <div className="grid grid-cols-1 gap-2.5">
                <article className="rounded-2xl border-2 border-black bg-white p-3 shadow-[3px_3px_0_#17171A]">
                  <h3 className="font-display font-black">VERBAL</h3><p className="word text-[13px] sm:text-sm font-medium">Palabras · <b>digital</b></p>
                </article>
                <article className="rounded-2xl border-2 border-black bg-[#17171A] text-white p-3 shadow-[3px_3px_0_#0E9A8B]">
                  <h3 className="font-display font-black">NO VERBAL</h3><p className="word text-[13px] sm:text-sm">Gestos, posturas, expresiones · <b>analógica</b></p>
                </article>
              </div>
              <SmallLink>se divide en 3 ramas</SmallLink>
              <div className="space-y-3">
                <article className="rounded-[22px] border-[3px] border-black bg-[#E6FFF7] p-4 shadow-[4px_4px_0_#17171A]">
                  <div className="flex items-center gap-2"><Eye size={19} /><h3 className="font-display font-black text-lg sm:text-xl">QUINESIA</h3></div>
                  <p className="word font-bold text-[13px] sm:text-sm mt-1">Movimientos, expresiones y posturas</p>
                  <ul className="mt-2.5 space-y-1.5">
                    {[{a:"Emblemáticos",b:"representan una idea"},{a:"Ilustrativos",b:"complementan lo verbal"},{a:"Emocionales / adaptativos",b:""},{a:"Reguladores",b:"turnos de palabra"}].map((t)=>(
                      <li key={t.a} className="word bg-white border-2 border-black rounded-lg px-2.5 py-1.5 text-[12.5px] sm:text-[13px] leading-snug"><b>{t.a}</b>{t.b ? <span className="font-normal text-zinc-600"> · {t.b}</span> : null}</li>
                    ))}
                  </ul>
                  <p className="mt-2.5 text-[12.5px] sm:text-[13px] font-bold bg-[#0E9A8B] text-white rounded-lg px-2.5 py-1.5 word">👁️ Mirada · 😊 Sonrisa · 🧍 Postura <span className="font-normal">(cultura)</span></p>
                </article>

                <article className="rounded-[22px] border-[3px] border-black bg-[#EAF2FF] p-4 shadow-[4px_4px_0_#17171A]">
                  <div className="flex items-center gap-2"><Ruler size={19} /><h3 className="font-display font-black text-lg sm:text-xl">PROXÉMICA</h3></div>
                  <p className="word font-bold text-[13px] sm:text-sm mt-1">Distancia física entre personas</p>
                  <div className="mt-3 flex h-11 rounded-full overflow-hidden border-2 border-black">
                    {distances.map(d=><div key={d.name} style={{width:d.w, background:d.color}} className="grid place-items-center text-white text-[10px] font-bold text-center leading-none px-0.5">{d.name}</div>)}
                  </div>
                  <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                    {distances.map(d=>(
                      <div key={d.name} className="bg-white border-2 border-black rounded-lg px-2 py-1.5"><p className="word font-bold text-[13px] flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full shrink-0" style={{background:d.color}} />{d.name}</p><p className="font-bold text-[12.5px]">{d.range}</p></div>
                    ))}
                  </div>
                </article>

                <article className="rounded-[22px] border-[3px] border-black bg-[#FFF3D6] p-4 shadow-[4px_4px_0_#17171A]">
                  <div className="flex items-center gap-2"><Volume2 size={19} /><h3 className="font-display font-black text-lg sm:text-xl">PARALINGÜÍSTICA</h3></div>
                  <p className="word font-bold text-[13px] sm:text-sm mt-1">Matiza el mensaje</p>
                  <div className="mt-2.5 space-y-1.5">
                    <div className="bg-white border-2 border-black rounded-lg px-2.5 py-2"><p className="font-bold text-[13px]">🗣️ Oral</p><p className="word text-[12.5px] sm:text-[13px]">ritmo, tono y volumen</p></div>
                    <div className="bg-white border-2 border-black rounded-lg px-2.5 py-2"><p className="font-bold text-[13px]">✍️ Escrita</p><p className="word text-[12.5px] sm:text-[13px]">distribución, tipografía y puntuación</p></div>
                    <div className="bg-white border-2 border-black rounded-lg px-2.5 py-2"><p className="font-bold text-[13px]">💬 Otros</p><p className="word text-[12.5px] sm:text-[13px]">emoticonos, abreviaturas</p></div>
                  </div>
                </article>
              </div>
            </div>

            {/* RAMA RELACIONES */}
            <div className={`transition ${dim("relaciones")}`}>
              <div className="hidden md:flex flex-col items-center" aria-hidden="true"><span className="block h-5 w-[3px] bg-black" /><ArrowDown size={16} /></div>
              <button onClick={()=>setActive(isActive("relaciones") ? "all" : "relaciones")} aria-pressed={isActive("relaciones")} className={`w-full text-left rounded-[22px] border-[3px] border-black p-4 shadow-[4px_4px_0_#17171A] transition ${isActive("relaciones") ? "bg-[#7A5CFF] text-white" : "bg-[#F0EBFF]"}`}>
                <span className="inline-block rounded-full bg-[#7A5CFF] text-white border-2 border-black px-2.5 py-0.5 text-[11px] font-black tracking-widest">RAMA 3</span>
                <span className="block font-display font-black text-[clamp(1.3rem,2.5vw,1.7rem)] leading-none mt-2">Se relaciona así</span>
                <span className="block font-display font-black text-xl mt-1">¿QUÉ HACE LO NO VERBAL?</span>
              </button>
              <Link>puede</Link>
              <div className="space-y-2.5">
                {relations.map(r=>(
                  <article key={r.name} className="bg-white border-2 border-black rounded-2xl p-3 shadow-[3px_3px_0_#17171A]">
                    <div className="flex items-center gap-2"><span className="w-7 h-7 rounded-full grid place-items-center text-white shrink-0" style={{background:r.color}}><r.icon size={14} /></span><h3 className="word font-display font-black text-[16px] leading-none">{r.name}</h3></div>
                    <p className="word mt-1.5 text-[13px] font-semibold">{r.does}</p>
                    <p className="word mt-1.5 text-[12.5px] sm:text-[13px] bg-[#FFF8E8] border border-dashed border-black/40 rounded-lg px-2 py-1.5">{r.ex}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* RAMA PRÁCTICA */}
          <div className={`mt-6 transition ${dim("practica")}`}>
            <div className="flex flex-col items-center" aria-hidden="true"><span className="block h-4 w-[3px] bg-black" /><span className="rounded-full border-2 border-black bg-[#FF5A4E] text-white px-3 py-0.5 text-[11px] font-black tracking-widest uppercase">en la práctica exige</span><span className="block h-4 w-[3px] bg-black" /></div>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              <article className="md:col-span-3 rounded-[24px] border-[3px] border-black bg-[#FF5A4E] text-white p-4 sm:p-5 shadow-[5px_5px_0_#17171A]">
                <div className="flex items-center gap-2"><AlertTriangle /><h2 className="font-display font-black text-[clamp(1.3rem,3vw,1.8rem)] leading-none">OJO · Tocar al paciente</h2></div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Pedir permiso","Disculparse si se rechaza o era inevitable","Aproximación gradual","Explicar antes el procedimiento"].map(t=>(
                    <span key={t} className="word bg-white text-black border-2 border-black rounded-full px-3 py-1.5 text-[12.5px] sm:text-sm font-bold">{t}</span>
                  ))}
                </div>
                <p className="mt-3 flex gap-2 text-sm sm:text-[15px] font-medium word"><Hand className="shrink-0" size={20} /> El contacto también comunica: hazlo con permiso y explicación.</p>
              </article>
              <article className="md:col-span-2 rounded-[24px] border-[3px] border-black bg-[#17171A] text-white p-4 sm:p-5 shadow-[5px_5px_0_#FFB800]">
                <div className="flex items-center gap-2"><BookOpen size={20} /><h2 className="font-display font-black text-[clamp(1.3rem,3vw,1.8rem)] leading-none">CAE EN EXAMEN</h2></div>
                <p className="word mt-3 text-[15px] sm:text-base leading-snug">Pregunta corta: <b>«¿Cuáles son los axiomas básicos?»</b></p>
                <p className="word mt-2 text-sm text-zinc-300">Ejercicio 40 · Nivel Suprema. Aprende los seis.</p>
                <p className="mt-3 inline-block bg-[#FFB800] text-black font-black rounded-full px-3 py-1.5 text-sm">A · B · C · D · E · F</p>
              </article>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-center">
              <Sparkles size={16} />
              <p className="word text-[13px] sm:text-sm font-bold">Para repasar: central → definición → 3 ramas → práctica. Si lo no verbal contradice lo verbal, cree al cuerpo.</p>
            </div>
          </div>
        </section>

        <p className="text-center text-[11px] sm:text-xs font-bold tracking-widest uppercase mt-6 text-zinc-600">Ficha 9 · La comunicación · Mapa conceptual</p>
      </main>
    </div>
  );
}
