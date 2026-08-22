export default function Categories(){
  return (
    <section className="py-16 lg:py-24 bg-[#F7F1E8]">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <h2 className="font-serif text-[36px] lg:text-[48px] leading-none tracking-[-0.03em] text-[#2A1A12] text-center">A Taste of Indian <span className="italic font-light text-[#6B3A1E]">Tradition</span></h2>
        <div className="mt-10 grid lg:grid-cols-2 gap-6">
          <a href="#products" className="group relative rounded-[28px] overflow-hidden h-[420px] border border-[#EFE4D2] bg-white block">
            <img src="https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=900&q=80&auto=format&fit=crop" alt="Seeds of goodness" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700"/>
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A120B]/80 via-[#1A120B]/10 to-transparent"/>
            <div className="absolute bottom-0 p-8">
              <div className="text-[11px] tracking-[0.18em] uppercase font-semibold text-white/70">Collection 01</div>
              <div className="mt-2 font-serif text-[30px] leading-none text-white">Seeds of Goodness</div>
              <div className="mt-2 text-sm text-white/80">Flaxseed • Sesame • Pumpkin • Mustard</div>
              <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition">Explore Collection <span>→</span></div>
            </div>
          </a>
          <a href="#products" className="group relative rounded-[28px] overflow-hidden h-[420px] border border-[#EFE4D2] bg-white block">
            <img src="https://images.unsplash.com/photo-1512621776952-a57141f2eefd?w=900&q=80&auto=format&fit=crop" alt="Traditional nutrition" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700"/>
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A120B]/80 via-[#1A120B]/10 to-transparent"/>
            <div className="absolute bottom-0 p-8">
              <div className="text-[11px] tracking-[0.18em] uppercase font-semibold text-white/70">Collection 02</div>
              <div className="mt-2 font-serif text-[30px] leading-none text-white">Traditional Nutrition</div>
              <div className="mt-2 text-sm text-white/80">Makhana • Kala Chana • Sattu</div>
              <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition">Explore Collection <span>→</span></div>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
