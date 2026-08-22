"use client";
import { products } from "@/data/products";
import { motion } from "framer-motion";

export default function FeaturedProducts(){
  return (
    <section id="products" className="py-16 lg:py-24 bg-[#F7F1E8]">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-[11px] tracking-[0.2em] uppercase font-semibold text-[#6B3A1E]">Our Collection <span className="hindi tracking-normal text-[13px]">हमारी टोकरी</span></div>
          <h2 className="mt-3 font-serif text-[38px] lg:text-[48px] leading-[0.95] tracking-[-0.03em] text-[#2A1A12]">
            Naturally Better.<br/><span className="italic font-light text-[#65734D]">Traditionally Rooted.</span>
          </h2>
          <p className="mt-4 text-[#2A1A12]/60 leading-7">Explore our collection of wholesome products sourced from the richness of Indian agriculture.</p>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {products.map((p, i)=>(
            <motion.div
              key={p.slug}
              initial={{opacity:0, y:14}}
              whileInView={{opacity:1, y:0}}
              viewport={{once:true, margin:"-80px"}}
              transition={{delay: i*0.05, duration:0.5}}
              className="group relative bg-white rounded-[4px] overflow-hidden border-2 border-[#B58A3A]/45 hover:shadow-[0_18px_50px_rgba(42,26,18,0.10)] hover:-translate-y-1 transition-all duration-300 before:absolute before:inset-[6px] before:pointer-events-none before:border before:border-[#B58A3A]/25"
            >
              <div className="relative h-[260px] overflow-hidden flex items-center justify-center p-6" style={{background: p.accentSoft}}>
                <img src={p.image} alt={p.name} className="w-full h-full object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.10)] group-hover:scale-105 transition duration-700"/>
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] tracking-[0.14em] uppercase font-semibold text-[#2A1A12] border border-black/5">{p.category}</div>
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white grid place-items-center text-[#2A1A12] shadow">↗</div>
                <div className="absolute bottom-3 left-4 flex gap-1.5">
                  {p.benefits.slice(0,2).map(b=> <span key={b} className="text-[11px] px-2.5 py-1 rounded-full bg-[#2A1A12] text-white font-medium">{b}</span>)}
                </div>
              </div>
              <div className="p-6">
                <div className="h-px bg-[#B58A3A]/35 mb-4" />
                <h3 className="font-serif text-[22px] leading-none tracking-[-0.02em] text-[#2A1A12]">{p.name}</h3>
                <div className="hindi text-[#7A1F2B] text-[17px] mt-1">{p.hindi}</div>
                <p className="mt-2 text-[13.5px] leading-6 text-[#2A1A12]/60 line-clamp-2">{p.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-[11px] tracking-[0.12em] uppercase font-semibold text-[#6B3A1E]">{p.weight}</span>
                  <a href={`#showcase`} className="text-[13px] font-semibold text-[#2A1A12] inline-flex items-center gap-1.5 group-hover:gap-2 transition-all">View Product <span className="w-6 h-6 rounded-full border border-[#2A1A12]/15 grid place-items-center">→</span></a>
                </div>
              </div>
              <div className="absolute inset-x-0 bottom-0 h-1" style={{background:p.accent}}/>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
