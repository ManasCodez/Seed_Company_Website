"use client";
import { useState } from "react";
import { products } from "@/data/products";
import { motion, AnimatePresence } from "framer-motion";

export default function InteractiveShowcase(){
  const [active, setActive] = useState(0);
  const p = products[active];
  return (
    <section id="showcase" className="py-14 lg:py-20 bg-[#FFFBF2] border-y border-[#EFE4D2]">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
          {/* nav */}
          <div className="lg:w-[340px] shrink-0">
            <div className="text-[11px] tracking-[0.2em] uppercase font-semibold text-[#6B3A1E]">Interactive Showcase <span className="hindi tracking-normal text-[13px]">अपनी पसंद चुनें</span></div>
            <h3 className="mt-2 font-serif text-[28px] leading-none tracking-[-0.02em] text-[#2A1A12]">Choose your<br/>wholesomeness.</h3>
            <div className="mt-6 flex lg:flex-col gap-2 overflow-auto no-scrollbar pb-2 lg:pb-0 snap-x">
              {products.map((prod, idx)=>(
                <button
                  key={prod.slug}
                  onClick={()=>setActive(idx)}
                    className={`snap-start shrink-0 lg:shrink text-left flex items-center gap-4 px-4 py-3.5 rounded-2xl border transition-all ${idx===active?'bg-[#7A1F2B] text-white border-[#7A1F2B] shadow-lg':'bg-white border-[#EFE4D2] text-[#2A1A12] hover:border-[#B54A2D]/50'}`}
                >
                  <span className="w-11 h-11 rounded-xl overflow-hidden bg-white shrink-0 border border-black/5 p-1">
                    <img src={prod.image} alt={prod.name} className="w-full h-full object-contain"/>
                  </span>
                  <span className="min-w-[120px]">
                    <div className={`text-[14px] font-semibold leading-none ${idx===active?'text-white':'text-[#2A1A12]'}`}>{prod.name}</div>
                    <div className={`hindi text-[13px] mt-1 ${idx===active?'text-white/75':'text-[#7A1F2B]'}`}>{prod.hindi}</div>
                    <div className={`text-xs ${idx===active?'text-white/60':'text-[#2A1A12]/50'}`}>{prod.category}</div>
                  </span>
                  {idx===active && <span className="ml-auto hidden lg:block text-white/70">●</span>}
                </button>
              ))}
            </div>
          </div>

          {/* display */}
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={p.slug}
                initial={{opacity:0, y:12}}
                animate={{opacity:1, y:0}}
                exit={{opacity:0, y:-8}}
                transition={{duration:0.45}}
                className="rounded-[28px] overflow-hidden border border-[#EFE4D2] bg-white shadow-[0_16px_50px_rgba(42,26,18,0.08)] grid lg:grid-cols-[1.1fr_0.9fr]"
              >
                <div className="relative h-[380px] lg:h-auto min-h-[420px] flex items-center justify-center p-8 lg:p-10" style={{background: p.accentSoft}}>
                  <img src={p.image} alt={p.name} className="w-full h-full object-contain drop-shadow-[0_16px_32px_rgba(0,0,0,0.16)] max-h-[360px]"/>
                  <div className="absolute bottom-4 left-4 right-4 flex gap-2 flex-wrap">
                    {p.highlights?.map(h=> <span key={h} className="px-3 py-1.5 rounded-full bg-white/90 backdrop-blur text-[11px] font-semibold text-[#2A1A12]">{h}</span>)}
                  </div>
                  <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-white text-[11px] tracking-[0.14em] uppercase font-bold text-[#2A1A12]">Origin • {p.origin}</div>
                </div>
                <div className="p-7 lg:p-9 flex flex-col">
                  <div className="w-10 h-1 rounded-full" style={{background:p.accent}}/>
                  <h4 className="mt-4 font-serif text-[32px] leading-none tracking-[-0.02em] text-[#2A1A12]">{p.name}</h4>
                  <div className="hindi text-[#7A1F2B] text-[21px] mt-1">{p.hindi}</div>
                  <div className="text-[11px] tracking-[0.14em] uppercase font-semibold text-[#6B3A1E] mt-1">{p.category}</div>
                  <p className="mt-4 text-[14.5px] leading-7 text-[#2A1A12]/70">{p.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.benefits.map(b=> <span key={b} className="px-3 py-1.5 rounded-full border text-xs font-semibold" style={{borderColor:p.accent, color:p.accent, background:`${p.accent}10`}}>{b}</span>)}
                  </div>
                  <div className="mt-auto pt-6 flex gap-3">
                    <span className="h-11 px-5 rounded-full border border-[#EFE4D2] bg-[#F7F1E8] grid place-items-center text-sm font-semibold text-[#2A1A12]">{p.weight}</span>
                    <span className="h-11 px-5 rounded-full bg-white border border-[#EFE4D2] grid place-items-center text-xs font-medium text-[#2A1A12]/60">Display Only</span>
                  </div>
                  <div className="mt-4 text-xs text-[#2A1A12]/50">Hygienically packed • Quality checked • Farm to table</div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
