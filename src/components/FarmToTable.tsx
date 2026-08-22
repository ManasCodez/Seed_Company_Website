const steps = [
  { n:"01", t:"Sourced", d:"Products are selected from trusted agricultural sources." },
  { n:"02", t:"Selected", d:"Each batch is carefully checked for quality." },
  { n:"03", t:"Packed", d:"Products are securely packed to preserve freshness." },
  { n:"04", t:"Delivered", d:"Natural goodness reaches your table." },
];
export default function FarmToTable(){
  return (
    <section className="py-16 lg:py-20 bg-[#FFFBF2] border-y border-[#EFE4D2]">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-serif text-[32px] lg:text-[40px] leading-none tracking-[-0.03em] text-[#2A1A12]">From Farm to Table</h2>
          <div className="text-sm text-[#2A1A12]/60 max-w-[420px]">A simple, honest chain — honouring farmers, protecting purity, delivering joy.</div>
        </div>
        <div className="mt-10 relative">
          <div className="hidden lg:block absolute top-[34px] left-[6%] right-[6%] h-px bg-[#EFE4D2]"/>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map(s=>(
              <div key={s.n} className="relative bg-white rounded-2xl border border-[#EFE4D2] p-6 hover:shadow-[0_12px_30px_rgba(42,26,18,0.08)] transition">
                <div className="w-10 h-10 rounded-full bg-[#2A1A12] text-white grid place-items-center text-xs font-bold mx-auto lg:mx-0 relative z-10">{s.n}</div>
                <div className="mt-4 font-serif text-[20px] leading-none text-[#2A1A12] text-center lg:text-left">{s.t}</div>
                <div className="mt-2 text-[13.5px] leading-6 text-[#2A1A12]/60 text-center lg:text-left">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
