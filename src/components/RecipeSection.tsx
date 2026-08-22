const recipes = [
  { title:"Roasted Makhana Snack", desc:"Lightly roasted with ghee, black pepper and Himalayan salt — a 5-minute super-snack.", img:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=700&q=80&auto=format&fit=crop" },
  { title:"Flaxseed Energy Mix", desc:"Toasted flaxseed with jaggery and peanuts — wholesome bites for busy days.", img:"https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=700&q=80&auto=format&fit=crop" },
  { title:"Traditional Sattu Drink", desc:"The iconic Bihar cooler — sattu, lemon, roasted cumin and a pinch of black salt.", img:"https://images.unsplash.com/photo-1512621776952-a57141f2eefd?w=700&q=80&auto=format&fit=crop" },
];
export default function RecipeSection(){
  return (
    <section className="py-16 lg:py-24 bg-[#FFFBF2]">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-[11px] tracking-[0.2em] uppercase font-semibold text-[#6B3A1E]">Inspired by Indian Kitchens</div>
            <h2 className="mt-2 font-serif text-[32px] lg:text-[40px] leading-none tracking-[-0.03em] text-[#2A1A12]">Cook. Nourish. Celebrate.</h2>
          </div>
          <a href="#products" className="text-sm font-semibold text-[#2A1A12] underline decoration-[#B98A3D] underline-offset-4">View all recipes →</a>
        </div>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {recipes.map(r=>(
            <div key={r.title} className="group rounded-[24px] overflow-hidden bg-white border border-[#EFE4D2] hover:shadow-[0_16px_40px_rgba(42,26,18,0.10)] transition">
              <div className="h-[220px] overflow-hidden">
                <img src={r.img} alt={r.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-700"/>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-[20px] leading-none text-[#2A1A12]">{r.title}</h3>
                <p className="mt-2 text-[13.5px] leading-6 text-[#2A1A12]/60">{r.desc}</p>
                <button className="mt-4 h-9 px-5 rounded-full border border-[#2A1A12]/10 text-[13px] font-semibold hover:bg-[#2A1A12] hover:text-white transition">Read Recipe</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
