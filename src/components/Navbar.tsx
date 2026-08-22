"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Home", href: "#home" },
  { label: "Our Products", href: "#products" },
  { label: "Our Story", href: "#story" },
  { label: "Quality", href: "#quality" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#F8F0DE]/95 backdrop-blur-xl shadow-[0_8px_30px_rgba(106,56,37,0.10)]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-[1280px] px-6 lg:px-8 h-[76px] flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          {/* grain motif mark */}
          <span className="relative w-11 h-11 rounded-full bg-[#7A1F2B] grid place-items-center border border-[#B58A3A]/60 shadow-[inset_0_0_0_2px_rgba(248,240,222,0.15)]">
            <svg width="20" height="26" viewBox="0 0 40 90" fill="none" aria-hidden>
              <path d="M20 86 V34" stroke="#E9D6B4" strokeWidth="2"/>
              {[...Array(4)].map((_, i) => {
                const y = 32 + i * 12;
                return (
                  <g key={i}>
                    <ellipse cx="13.5" cy={y} rx="3.6" ry="7.5" transform={`rotate(24 13.5 ${y})`} fill="#D79A1E"/>
                    <ellipse cx="26.5" cy={y} rx="3.6" ry="7.5" transform={`rotate(-24 26.5 ${y})`} fill="#D79A1E"/>
                  </g>
                );
              })}
              <ellipse cx="20" cy="22" rx="3.8" ry="8.4" fill="#E9D6B4"/>
            </svg>
          </span>
          <span className="leading-none">
            <span className="block font-display text-[21px] tracking-[0.06em] text-[#3A2317]">DesiTokri</span>
            <span className="hindi block text-[11px] text-[#B54A2D] mt-0.5">भारत की मिट्टी से</span>
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-5 xl:gap-8">
          {links.map(l => (
            <a key={l.label} href={l.href} className="text-[13px] tracking-[0.08em] uppercase font-semibold text-[#3A2317]/75 hover:text-[#7A1F2B] transition-colors relative group">
              {l.label}
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 group-hover:w-5 h-[2px] rounded-full bg-[#B58A3A] transition-all duration-300" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button aria-label="Search" className="w-9 h-9 rounded-full border border-[#B58A3A]/50 text-[#6A3825] grid place-items-center hover:bg-[#7A1F2B] hover:text-[#F8F0DE] hover:border-[#7A1F2B] transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="11" cy="11" r="7"/><path d="M20 20 17 17"/></svg>
          </button>
          <a href="#contact" className="hidden sm:inline-flex h-10 px-4 lg:px-5 xl:px-6 rounded-[10px] bg-[#D79A1E] text-[#3A2317] text-[12px] lg:text-[13px] tracking-[0.06em] uppercase font-bold items-center whitespace-nowrap shrink-0 border-b-2 border-[#A87512] hover:bg-[#B54A2D] hover:border-[#7A1F2B] hover:text-[#F8F0DE] transition-colors">
            Contact Us
          </a>
          <button onClick={()=>setOpen(!open)} className="lg:hidden w-9 h-9 rounded-[10px] bg-[#7A1F2B] text-[#F8F0DE] grid place-items-center border border-[#B58A3A]/40">
            <span className="space-y-1 block">
              <span className={`block w-4 h-0.5 bg-current transition ${open?'rotate-45 translate-y-1':''}`}></span>
              <span className={`block w-4 h-0.5 bg-current ${open?'opacity-0':''}`}></span>
              <span className={`block w-4 h-0.5 bg-current transition ${open?'-rotate-45 -translate-y-1':''}`}></span>
            </span>
          </button>
        </div>
      </nav>

      {/* block-print accent line */}
      <div className="border-blockprint" aria-hidden/>

      <AnimatePresence>
        {open && (
          <motion.div initial={{height:0, opacity:0}} animate={{height:"auto", opacity:1}} exit={{height:0, opacity:0}} className="lg:hidden overflow-hidden bg-[#F8F0DE] border-t border-[#E9D6B4]">
            <div className="px-6 py-6 flex flex-col gap-4">
              {links.map(l=> <a key={l.label} href={l.href} onClick={()=>setOpen(false)} className="text-[14px] tracking-[0.08em] uppercase font-semibold text-[#3A2317]">{l.label}</a>)}
              <a href="#contact" onClick={()=>setOpen(false)} className="mt-2 h-11 rounded-[10px] bg-[#365C3A] text-[#F8F0DE] grid place-items-center text-[13px] tracking-[0.08em] uppercase font-bold">Contact Us</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
