export default function Footer(){
  return (
    <footer id="contact" className="bg-[#17120F] text-[#EFE4D2] border-t-4 border-[#B58A3A]">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-[#F7F1E8] text-[#2A1A12] grid place-items-center font-serif">दे</span>
              <span className="font-serif text-[22px] tracking-[-0.02em] font-semibold text-white">DesiTokri</span>
            </div>
            <div className="mt-3 hindi text-[21px] text-white/85">स्वाद जो परंपरा से जुड़ा है।</div>
            <div className="mt-1 text-sm text-white/60">The Wholesome Taste of Indian Tradition.</div>
            <div className="mt-2 text-[11px] tracking-[0.16em] uppercase font-semibold text-[#D79A1E]">Rooted in Tradition. Grown for Today.</div>
            <p className="mt-6 text-sm leading-6 text-white/60 max-w-[420px]">Premium natural products — makhana, seeds, chana and sattu — sourced from trusted farms and packed with care for modern Indian homes.</p>
            <div className="mt-6 flex gap-2">
              {["IG","FB","IN","✉"].map(s=> <a key={s} href="#" className="w-9 h-9 rounded-full border border-white/10 grid place-items-center text-xs hover:bg-white hover:text-[#1A120B] transition">{s}</a>)}
            </div>
          </div>
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 lg:border-l lg:border-[#B58A3A]/30 lg:pl-10">
            <div>
              <div className="text-[11px] tracking-[0.16em] uppercase font-semibold text-white/50">Explore</div>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li><a href="#home" className="hover:text-white">Home</a></li>
                <li><a href="#products" className="hover:text-white">Products</a></li>
                <li><a href="#story" className="hover:text-white">About Us</a></li>
              </ul>
            </div>
            <div>
              <div className="text-[11px] tracking-[0.16em] uppercase font-semibold text-white/50">Products</div>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>Makhana</li><li>Seeds</li><li>Kala Chana</li><li>Sattu</li>
              </ul>
            </div>
            <div>
              <div className="text-[11px] tracking-[0.16em] uppercase font-semibold text-white/50">Connect</div>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>hello@desitokri.in</li><li>+91 98 000 00000</li><li>Jaipur • Delhi • Patna</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3 justify-between text-xs text-white/50">
          <div>© 2026 DesiTokri. All rights reserved. Made with ♥ for Indian kitchens.</div>
          <div className="flex gap-4"><a href="#" className="hover:text-white">Privacy Policy</a><a href="#" className="hover:text-white">Terms & Conditions</a></div>
        </div>
      </div>
    </footer>
  )
}
