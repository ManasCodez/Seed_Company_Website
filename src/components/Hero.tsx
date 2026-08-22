"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="texture-paper relative overflow-hidden bg-[#F7F1E8] pt-[72px]">
      <div className="absolute inset-0 pointer-events-none opacity-[0.12] pattern-block" />
      <div className="absolute -right-16 top-24 h-72 w-72 rounded-full border border-[#B58A3A]/30" />
      <div className="absolute -right-8 top-32 h-56 w-56 rounded-full border border-[#B54A2D]/20" />

      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* left */}
          <div className="lg:col-span-6">
            <motion.div initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} transition={{duration:0.7}} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#B98A3D]/30 bg-white/70 backdrop-blur text-[11px] tracking-[0.18em] uppercase font-semibold text-[#6B3A1E]">
              <span className="w-2 h-2 rounded-full bg-[#65734D] animate-pulse"/> The Wholesome Taste of Indian Tradition
            </motion.div>

            <motion.h1 initial={{opacity:0, y:18}} animate={{opacity:1, y:0}} transition={{delay:0.1, duration:0.7}} className="mt-6 font-serif text-[42px] sm:text-[52px] lg:text-[64px] leading-[0.92] tracking-[-0.03em] text-[#2A1A12]">
              Purani Parampara.<br/>
              <span className="hindi text-[#7A1F2B]">नई पहचान।</span>
            </motion.h1>

            <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.25}} className="mt-6 max-w-[520px] text-[16px] leading-7 text-[#2A1A12]/70">
              भारत की मिट्टी, मौसम और मेहनत से निकली रोज़मर्रा की अच्छाई। Carefully selected, naturally wholesome, and made for modern Indian living.
            </motion.p>

            <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.35}} className="mt-8 flex flex-wrap gap-4">
              <a href="#products" className="h-12 px-8 rounded-full bg-[#2A1A12] text-[#F7F1E8] inline-flex items-center gap-2 text-[13px] tracking-[0.08em] uppercase font-semibold hover:bg-[#6B3A1E] transition-colors">
                View Collection <span>→</span>
              </a>
              <a href="#story" className="h-12 px-8 rounded-full border border-[#2A1A12]/15 bg-white/60 backdrop-blur inline-flex items-center text-[13px] tracking-[0.08em] uppercase font-semibold text-[#2A1A12] hover:bg-white transition">
                Our Story
              </a>
            </motion.div>

            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1,2,3].map(i=> <img key={i} src={`https://i.pravatar.cc/80?img=${10+i}`} alt="customer" className="w-9 h-9 rounded-full border-2 border-[#F7F1E8] object-cover"/>)}
              </div>
              <div className="text-sm leading-tight">
                <div className="font-semibold text-[#2A1A12]">Trusted by 12,000+ families</div>
                <div className="text-[#2A1A12]/60 text-[13px]">★★★★★ 4.9/5 average rating</div>
              </div>
            </div>
          </div>

          {/* right composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-[560px] aspect-[1.05/1] lg:aspect-[1/1]">
              {/* main card with product bowls */}
              <motion.div initial={{opacity:0, scale:0.98, y:10}} animate={{opacity:1, scale:1, y:0}} transition={{duration:0.8, delay:0.2}} className="absolute inset-0 rounded-[32px] bg-[#E9D6B4]/45 shadow-[0_20px_80px_rgba(42,26,18,0.14)] overflow-hidden border-2 border-[#B58A3A]/40 flex items-center justify-center p-6 lg:p-8 grain">
                <img src="https://res.cloudinary.com/axonfbb0/image/upload/v1787391577/mix.png" alt="DesiTokri premium mix - assortment of natural Indian products" className="w-full h-full object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.12)]"/>
              </motion.div>

              {/* secondary floating cards */}
              <motion.div initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{delay:0.5, duration:0.7}} className="absolute -left-4 sm:-left-8 top-[18%] bg-white rounded-2xl shadow-[0_12px_40px_rgba(42,26,18,0.14)] p-3 flex items-center gap-3 border border-[#EFE4D2]">
                <img src="https://res.cloudinary.com/axonfbb0/image/upload/v1787390666/makhana.png" alt="Makhana" className="w-14 h-14 rounded-xl object-contain bg-white p-1"/>
                <div>
                  <div className="text-[11px] tracking-[0.14em] uppercase text-[#6B3A1E]/70 font-semibold">Makhana <span className="hindi normal-case tracking-normal">मखाना</span></div>
                  <div className="text-sm font-semibold text-[#2A1A12]">Lotus Popped</div>
                  <div className="text-xs text-[#65734D]">Light & Nutritious</div>
                </div>
              </motion.div>

              <motion.div initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{delay:0.6}} className="absolute -right-2 sm:-right-6 bottom-[16%] bg-[#1E241B] text-[#F7F1E8] rounded-2xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#B98A3D] grid place-items-center text-white">✦</div>
                <div>
                  <div className="text-sm font-semibold">Farm to Table</div>
                  <div className="text-xs text-white/70">Single origin • Hygienically packed</div>
                </div>
              </motion.div>

              {/* badges */}
              <motion.div animate={{y:[0,-6,0]}} transition={{repeat:Infinity, duration:4, ease:"easeInOut"}} className="absolute -top-3 right-12 bg-[#B98A3D] text-white text-[11px] tracking-[0.14em] uppercase font-bold px-4 py-2 rounded-full shadow-lg">
                100% Natural
              </motion.div>

              {/* dotted botanical svg */}
              <svg className="absolute -bottom-6 -left-6 w-32 h-32 opacity-20 hidden lg:block" viewBox="0 0 100 100" fill="none">
                <path d="M10 70 Q30 20 50 70 T90 70" stroke="#65734D" strokeWidth="1.2"/>
                <circle cx="50" cy="38" r="2" fill="#B98A3D"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
