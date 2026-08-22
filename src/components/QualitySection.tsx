export default function QualitySection(){
  return (
    <section id="quality" className="relative overflow-hidden bg-[#3A2317] text-[#F7F1E8] py-16 lg:py-24">
      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 border-b border-white/15 pb-8">
          <div className="max-w-3xl">
            <div className="text-[11px] tracking-[0.2em] uppercase font-semibold text-[#D79A1E]">Our Promise <span className="hindi tracking-normal text-[14px]">हमारा वचन</span></div>
            <h2 className="mt-3 font-serif text-[36px] lg:text-[48px] leading-[0.95] tracking-[-0.03em]">Quality You Can See.<br/><span className="text-[#E9D6B4]">Purity You Can Trust.</span></h2>
          </div>
          <p className="max-w-[280px] text-sm leading-6 text-[#F8F0DE]/65">Simple ingredients, carefully handled from source to seal.</p>
        </div>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#B58A3A]/35 border border-[#B58A3A]/35">
            {[
            {t:"Carefully Selected",d:"Only the finest lots make it to DesiTokri.", icon:"M12 3l2.2 6.8H21l-5.5 4 2.1 6.7-5.6-4-5.6 4 2.1-6.7-5.5-4h6.8L12 3z"},
            {t:"Naturally Wholesome",d:"No unnecessary processing, just nature.", icon:"M12 21C7 17 4 13.5 4 9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5c0 4-3 7.5-8 11.5z"},
            {t:"Hygienically Packed",d:"Sealed for freshness in food-grade packs.", icon:"M6 5h12v15H6z M9 5V3h6v2 M9 10h6 M9 14h4"},
            {t:"Quality Checked",d:"Multi-stage checks from farm to pack.", icon:"M12 3l7 3v5c0 4.5-3 7.5-7 10-4-2.5-7-5.5-7-10V6l7-3z M9 12l2 2 4-5"},
          ].map(x=>(
            <div key={x.t} className="bg-[#4A2D20] p-6 lg:p-7">
              <div className="w-10 h-10 border border-[#D79A1E]/60 grid place-items-center text-[#D79A1E]"><svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={x.icon}/></svg></div>
              <div className="mt-5 font-semibold">{x.t}</div>
              <div className="mt-2 text-sm leading-6 text-white/60">{x.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
