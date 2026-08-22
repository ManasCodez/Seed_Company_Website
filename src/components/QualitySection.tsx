export default function QualitySection(){
  return (
    <section id="quality" className="relative overflow-hidden bg-[#1E241B] text-[#F7F1E8] py-16 lg:py-24">
      <div className="absolute inset-0 opacity-10" style={{backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`}}/>
      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-[11px] tracking-[0.2em] uppercase font-semibold text-[#B98A3D]">Our Promise</div>
          <h2 className="mt-3 font-serif text-[36px] lg:text-[48px] leading-[0.95] tracking-[-0.03em]">Quality You Can See.<br/><span className="italic font-light text-[#EFE4D2]">Purity You Can Trust.</span></h2>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {t:"Carefully Selected",d:"Only the finest lots make it to DesiTokri."},
            {t:"Naturally Wholesome",d:"No unnecessary processing, just nature."},
            {t:"Hygienically Packed",d:"Sealed for freshness in food-grade packs."},
            {t:"Quality Checked",d:"Multi-stage checks from farm to pack."},
          ].map(x=>(
            <div key={x.t} className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur p-6">
              <div className="w-10 h-10 rounded-full border border-white/15 grid place-items-center text-[#B98A3D]">✦</div>
              <div className="mt-4 font-semibold">{x.t}</div>
              <div className="mt-2 text-sm leading-6 text-white/60">{x.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
