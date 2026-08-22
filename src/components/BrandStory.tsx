export default function BrandStory(){
  return (
    <section id="story" className="py-16 lg:py-24 bg-[#F7F1E8] relative overflow-hidden">
      <div className="absolute right-0 top-10 opacity-[0.05] hidden lg:block">
        <svg width="420" height="300" viewBox="0 0 420 300" fill="none"><path d="M20 180 Q120 40 220 180 T400 180" stroke="#2A1A12" strokeWidth="1.2"/></svg>
      </div>
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 relative">
            <div className="rounded-[28px] overflow-hidden border border-[#EFE4D2] shadow-[0_18px_60px_rgba(42,26,18,0.10)] aspect-[1.15/1] bg-white">
              <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&q=80&auto=format&fit=crop" alt="Indian farms and fields at golden hour" className="w-full h-full object-cover"/>
            </div>
            <div className="absolute -bottom-6 -right-2 lg:right-6 bg-white rounded-2xl border border-[#EFE4D2] shadow-xl p-5 flex gap-4 max-w-[300px]">
              <div className="w-12 h-12 rounded-full bg-[#EFE4D2] grid place-items-center text-[#6B3A1E] text-xl">🌾</div>
              <div>
                <div className="font-semibold text-[#2A1A12] text-sm">Generations of trust</div>
                <div className="text-[13px] text-[#2A1A12]/60 leading-5 mt-1">Partnering with farmer collectives across Bihar, MP, Rajasthan and Punjab.</div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 lg:pl-8">
            <div className="text-[11px] tracking-[0.2em] uppercase font-semibold text-[#6B3A1E]">Our Story</div>
            <h2 className="mt-3 font-serif text-[36px] lg:text-[44px] leading-[0.95] tracking-[-0.03em] text-[#2A1A12]">Rooted in the Soil.<br/><span className="italic font-light text-[#65734D]">Inspired by Tradition.</span></h2>
            <p className="mt-6 text-[15.5px] leading-7 text-[#2A1A12]/70">For generations, Indian kitchens have trusted simple, natural ingredients. At DesiTokri, we bring that tradition into modern homes through carefully selected products that celebrate purity, quality and the richness of Indian agriculture.</p>
            <p className="mt-4 text-[15.5px] leading-7 text-[#2A1A12]/70">We work directly with trusted agricultural sources, honouring age-old harvesting wisdom while meeting today’s standards of hygiene, freshness and traceability.</p>
            <div className="mt-8 grid grid-cols-3 gap-6 border-t border-[#EFE4D2] pt-8">
              <div><div className="font-serif text-[28px] leading-none text-[#2A1A12]">40+</div><div className="text-xs tracking-[0.12em] uppercase font-semibold text-[#6B3A1E]/70 mt-1">Villages</div></div>
              <div><div className="font-serif text-[28px] leading-none text-[#2A1A12]">7</div><div className="text-xs tracking-[0.12em] uppercase font-semibold text-[#6B3A1E]/70 mt-1">Products</div></div>
              <div><div className="font-serif text-[28px] leading-none text-[#2A1A12]">100%</div><div className="text-xs tracking-[0.12em] uppercase font-semibold text-[#6B3A1E]/70 mt-1">Natural</div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
