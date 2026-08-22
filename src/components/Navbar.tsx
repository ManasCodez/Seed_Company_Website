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
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 border-b ${
        scrolled
          ? "bg-[#FFFBF2]/90 backdrop-blur-xl border-[#EFE4D2] shadow-[0_8px_30px_rgba(42,26,18,0.06)]"
          : "bg-transparent border-transparent"
      }`}
    >
      <nav className="mx-auto max-w-[1280px] px-6 lg:px-8 h-[72px] flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-full bg-[#2A1A12] text-[#F7F1E8] grid place-items-center font-serif text-[18px] tracking-tight">दे</span>
          <span className="font-serif text-[22px] tracking-[-0.03em] font-semibold text-[#2A1A12]">DesiTokri</span>
          <span className="hidden sm:inline text-[10px] tracking-[0.24em] uppercase text-[#6B3A1E]/70 font-medium ml-1">Est. Tradition</span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {links.map(l => (
            <a key={l.label} href={l.href} className="text-[13.5px] tracking-[0.08em] uppercase font-medium text-[#2A1A12]/80 hover:text-[#2A1A12] transition-colors relative group">
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#B98A3D] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button aria-label="Search" className="w-9 h-9 rounded-full border border-[#2A1A12]/10 grid place-items-center hover:bg-[#2A1A12] hover:text-white transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="11" cy="11" r="7"/><path d="M20 20 17 17"/></svg>
          </button>
          <button aria-label="Cart" className="w-9 h-9 rounded-full border border-[#2A1A12]/10 grid place-items-center hover:bg-[#2A1A12] hover:text-white transition-colors relative">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M6 6h15l-1.5 9h-13z"/><path d="M6 6 5 2H2"/><circle cx="9" cy="20" r="1.8"/><circle cx="18" cy="20" r="1.8"/></svg>
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#C87522] text-white text-[10px] grid place-items-center font-bold">2</span>
          </button>
          <a href="#products" className="hidden sm:inline-flex h-9 px-6 rounded-full bg-[#2A1A12] text-[#F7F1E8] text-[13px] tracking-[0.08em] uppercase font-semibold items-center hover:bg-[#6B3A1E] transition-colors">
            Shop Now
          </a>
          <button onClick={()=>setOpen(!open)} className="lg:hidden w-9 h-9 rounded-full bg-[#2A1A12] text-white grid place-items-center">
            <span className="space-y-1 block">
              <span className={`block w-4 h-0.5 bg-white transition ${open?'rotate-45 translate-y-1':''}`}></span>
              <span className={`block w-4 h-0.5 bg-white ${open?'opacity-0':''}`}></span>
              <span className={`block w-4 h-0.5 bg-white transition ${open?'-rotate-45 -translate-y-1':''}`}></span>
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div initial={{height:0, opacity:0}} animate={{height:"auto", opacity:1}} exit={{height:0, opacity:0}} className="lg:hidden overflow-hidden bg-[#FFFBF2] border-t border-[#EFE4D2]">
            <div className="px-6 py-6 flex flex-col gap-4">
              {links.map(l=> <a key={l.label} href={l.href} onClick={()=>setOpen(false)} className="text-[14px] tracking-[0.08em] uppercase font-medium text-[#2A1A12]">{l.label}</a>)}
              <a href="#products" className="mt-2 h-11 rounded-full bg-[#2A1A12] text-white grid place-items-center text-[13px] tracking-[0.08em] uppercase font-semibold">Shop Now</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
