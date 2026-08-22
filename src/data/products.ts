export type Product = {
  slug: string;
  name: string;
  category: string;
  description: string;
  benefits: string[];
  weight: string;
  accent: string; // tailwind hex or token
  accentSoft: string;
  image: string;
  origin?: string;
  highlights?: string[];
};

export const products: Product[] = [
  {
    slug: "makhana",
    name: "Makhana",
    category: "Fox Nuts",
    description: "Light, wholesome and naturally delicious — India's beloved superfood, air-crisped to perfection.",
    benefits: ["Good Fiber","Antioxidant Rich","Light & Nutritious"],
    weight: "150g • 300g",
    accent: "#B98A3D",
    accentSoft: "#FFF3D6",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80&auto=format&fit=crop",
    origin: "Bihar • Mithila",
    highlights: ["Premium Grade","Naturally Wholesome","Lotus Harvest"]
  },
  {
    slug: "flaxseed",
    name: "Flaxseed",
    category: "Alsi",
    description: "A tiny seed packed with natural goodness — earthy, nutty and deeply nourishing.",
    benefits: ["High Fiber","Omega Rich","Heart Healthy"],
    weight: "250g • 500g",
    accent: "#6B3A1E",
    accentSoft: "#F3E0C8",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&q=80&auto=format&fit=crop",
    origin: "Madhya Pradesh",
    highlights: ["Cold Cleaned","Copper Warmth","Whole Seeds"]
  },
  {
    slug: "sesame",
    name: "Sesame Seeds",
    category: "Til",
    description: "Naturally nutritious and rich in everyday goodness — ivory seeds with golden warmth.",
    benefits: ["High Calcium","High Protein","Rich Minerals"],
    weight: "250g • 500g",
    accent: "#C87522",
    accentSoft: "#FFEBD1",
    image: "https://images.unsplash.com/photo-1506368083636-6defb67639a7?w=800&q=80&auto=format&fit=crop",
    origin: "Rajasthan • Gujarat",
    highlights: ["Unhulled & Hulled","Stone Cleaned","Aromatic"]
  },
  {
    slug: "pumpkin",
    name: "Pumpkin Seeds",
    category: "Kaddu Beej",
    description: "Emerald, buttery and protein-rich — a delicious source of plant-based nutrition.",
    benefits: ["Protein Rich","High Fiber","Magnesium"],
    weight: "200g • 400g",
    accent: "#65734D",
    accentSoft: "#E3EAD8",
    image: "https://images.unsplash.com/photo-1505575967455-362e9397d4dd?w=800&q=80&auto=format&fit=crop",
    origin: "Central India",
    highlights: ["Pepitas Grade","Olive Glow","Salt-Free"]
  },
  {
    slug: "mustard",
    name: "Mustard Seeds",
    category: "Sarson",
    description: "Authentic flavour rooted in Indian kitchens — tiny, pungent and powerfully aromatic.",
    benefits: ["Natural Spice","Traditional Taste","Antioxidant"],
    weight: "150g • 300g",
    accent: "#3E2A18",
    accentSoft: "#EDE0CB",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&q=80&auto=format&fit=crop",
    origin: "Rajasthan • Punjab",
    highlights: ["Bold Black","Cold Press Ready","Farm Aroma"]
  },
  {
    slug: "kala-chana",
    name: "Kala Chana",
    category: "Black Chickpea",
    description: "Wholesome Indian nutrition with natural protein — earthy, hearty and deeply satisfying.",
    benefits: ["High Protein","Natural Energy","Iron Rich"],
    weight: "500g • 1kg",
    accent: "#4A2E18",
    accentSoft: "#F1DDC2",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80&auto=format&fit=crop",
    origin: "Madhya Pradesh",
    highlights: ["Desi Variety","Stone Ground Choice","Slow Dried"]
  },
  {
    slug: "sattu",
    name: "Sattu",
    category: "Roasted Gram Flour",
    description: "Traditional nourishment for modern lifestyles — golden, protein-packed and instantly energising.",
    benefits: ["Protein Rich","Energy Packed","Gut Friendly"],
    weight: "300g • 600g",
    accent: "#B98A3D",
    accentSoft: "#FFF6DE",
    image: "https://images.unsplash.com/photo-1512621776952-a57141f2eefd?w=800&q=80&auto=format&fit=crop",
    origin: "Bihar • Uttar Pradesh",
    highlights: ["Chana Sattu","Wood-Roasted","Fine Sieved"]
  },
];
