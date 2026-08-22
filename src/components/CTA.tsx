export default function CTA(){
  return (
    <section className="py-10 lg:py-12 bg-[#F7F1E8]">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[24px] bg-[#9A4934] text-[#F7F1E8] p-8 lg:p-12 border border-[#7B3828] shadow-[0_18px_50px_rgba(106,56,37,0.16)]">
          <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80&auto=format&fit=crop" alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-gradient-to-r from-[#3A2317]/95 via-[#6A3825]/80 to-[#9A4934]/35" />
          <div className="absolute right-8 top-8 hidden lg:block h-40 w-40 rounded-full border border-white/25" />
          <div className="absolute right-14 top-14 hidden lg:block h-28 w-28 rounded-full border border-white/20" />
          <div className="relative max-w-[640px]">
            <div className="hindi text-sm text-[#F8F0DE]/75">परंपरा का स्वाद, आज आपके घर में</div>
            <h2 className="mt-3 font-serif text-[32px] lg:text-[44px] leading-[0.95] tracking-[-0.03em]">Bring Home the <span className="text-[#F8EFD9]">Goodness of Tradition.</span></h2>
            <p className="mt-4 text-[#F8F0DE]/80 leading-7">Explore naturally wholesome products, sourced with care from India&apos;s farms.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#products" className="h-12 px-8 rounded-full bg-[#F8F0DE] text-[#3A2317] inline-flex items-center text-[13px] tracking-[0.08em] uppercase font-semibold hover:bg-white transition">Explore Collection</a>
              <a href="#contact" className="h-12 px-8 rounded-full border border-[#F8F0DE]/45 inline-flex items-center text-[13px] tracking-[0.08em] uppercase font-semibold hover:bg-[#F8F0DE] hover:text-[#3A2317] transition">Contact Us</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
