"use client";
const items = [
  { title:"Premium Quality", hindi:"उत्तम गुणवत्ता", desc:"Carefully selected products", icon:"✥" },
  { title:"Naturally Sourced", hindi:"प्राकृतिक स्रोत", desc:"From trusted agricultural sources", icon:"◌" },
  { title:"Indian Heritage", hindi:"भारतीय विरासत", desc:"Rooted in traditional food culture", icon:"ॐ" },
  { title:"Wholesome Nutrition", hindi:"पौष्टिक अच्छाई", desc:"Simple, natural goodness", icon:"❋" },
];
export default function TrustSection(){
  return (
    <section className="bg-[#FFFBF2] border-y border-[#EFE4D2]">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-[#EFE4D2]">
          {items.map(it=>(
            <div key={it.title} className="py-8 lg:py-10 px-4 lg:px-8 flex gap-4 items-start group">
              <div className="w-10 h-10 rounded-full bg-[#F7F1E8] border border-[#B58A3A]/50 grid place-items-center text-[#7A1F2B] font-serif group-hover:bg-[#7A1F2B] group-hover:text-white transition-colors">{it.icon}</div>
              <div>
                <div className="font-semibold text-[#2A1A12] text-[14px] tracking-[-0.01em]">{it.title}</div>
                <div className="hindi text-[#7A1F2B] text-[13px] mt-0.5">{it.hindi}</div>
                <div className="text-[13px] text-[#2A1A12]/60 leading-5 mt-1">{it.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
