export default function CTA(){
  return (
    <section className="py-10 lg:py-12 bg-[#F7F1E8]">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="relative rounded-[28px] overflow-hidden bg-[#2A1A12] text-[#F7F1E8] p-8 lg:p-12">
          <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80&auto=format&fit=crop" alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover opacity-20"/>
          <div className="absolute inset-0 bg-gradient-to-r from-[#2A1A12] via-[#2A1A12]/80 to-transparent"/>
          <div className="relative max-w-[640px]">
            <h2 className="font-serif text-[32px] lg:text-[44px] leading-[0.95] tracking-[-0.03em]">Bring Home the <span className="italic font-light text-[#EFE4D2]">Goodness of Tradition.</span></h2>
            <p className="mt-4 text-white/70 leading-7">Explore our collection of naturally wholesome products — from lotus ponds of Bihar to mustard fields of Rajasthan.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#products" className="h-12 px-8 rounded-full bg-[#B98A3D] text-white inline-flex items-center text-[13px] tracking-[0.08em] uppercase font-semibold hover:bg-[#C87522] transition">Explore Collection</a>
              <a href="#contact" className="h-12 px-8 rounded-full border border-white/20 bg-white/10 backdrop-blur inline-flex items-center text-[13px] tracking-[0.08em] uppercase font-semibold hover:bg-white hover:text-[#2A1A12] transition">Contact Us</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
