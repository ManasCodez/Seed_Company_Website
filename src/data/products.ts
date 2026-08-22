export type Product = {
  slug: string;
  name: string;
  hindi: string;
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
    hindi: "मखाना",
    category: "Fox Nuts",
    description: "Light, wholesome and naturally delicious — India's beloved superfood, air-crisped to perfection.",
    benefits: ["Good Fiber","Antioxidant Rich","Light & Nutritious"],
    weight: "150g • 300g",
    accent: "#B58A3A",
    accentSoft: "#F8EFD9",
    image: "https://res.cloudinary.com/axonfbb0/image/upload/v1787390666/makhana.png",
    origin: "Bihar • Mithila",
    highlights: ["Premium Grade","Naturally Wholesome","Lotus Harvest"]
  },
  {
    slug: "flaxseed",
    name: "Flaxseed",
    hindi: "अलसी",
    category: "Alsi",
    description: "A tiny seed packed with natural goodness — earthy, nutty and deeply nourishing.",
    benefits: ["High Fiber","Omega Rich","Heart Healthy"],
    weight: "250g • 500g",
    accent: "#6A3825",
    accentSoft: "#F3E2CC",
    image: "https://res.cloudinary.com/axonfbb0/image/upload/v1787390666/flaxseed.png",
    origin: "Madhya Pradesh",
    highlights: ["Cold Cleaned","Copper Warmth","Whole Seeds"]
  },
  {
    slug: "sesame",
    name: "Sesame Seeds",
    hindi: "तिल",
    category: "Til",
    description: "Naturally nutritious and rich in everyday goodness — ivory seeds with golden warmth.",
    benefits: ["High Calcium","High Protein","Rich Minerals"],
    weight: "250g • 500g",
    accent: "#D79A1E",
    accentSoft: "#FBEDCB",
    image: "https://res.cloudinary.com/axonfbb0/image/upload/v1787390667/sesame_seeds.png",
    origin: "Rajasthan • Gujarat",
    highlights: ["Unhulled & Hulled","Stone Cleaned","Aromatic"]
  },
  {
    slug: "pumpkin",
    name: "Pumpkin Seeds",
    hindi: "कद्दू के बीज",
    category: "Kaddu Beej",
    description: "Emerald, buttery and protein-rich — a delicious source of plant-based nutrition.",
    benefits: ["Protein Rich","High Fiber","Magnesium"],
    weight: "200g • 400g",
    accent: "#365C3A",
    accentSoft: "#E4EBDA",
    image: "https://res.cloudinary.com/axonfbb0/image/upload/v1787390667/pumpkin_seeds.png",
    origin: "Central India",
    highlights: ["Pepitas Grade","Forest Green","Salt-Free"]
  },
  {
    slug: "mustard",
    name: "Mustard Seeds",
    hindi: "सरसों",
    category: "Sarson",
    description: "Authentic flavour rooted in Indian kitchens — tiny, pungent and powerfully aromatic.",
    benefits: ["Natural Spice","Traditional Taste","Antioxidant"],
    weight: "150g • 300g",
    accent: "#B54A2D",
    accentSoft: "#F6DFC4",
    image: "https://res.cloudinary.com/axonfbb0/image/upload/v1787391752/mustard_seeds.png",
    origin: "Rajasthan • Punjab",
    highlights: ["Bold Black","Cold Press Ready","Farm Aroma"]
  },
  {
    slug: "kala-chana",
    name: "Kala Chana",
    hindi: "काला चना",
    category: "Black Chickpea",
    description: "Wholesome Indian nutrition with natural protein — earthy, hearty and deeply satisfying.",
    benefits: ["High Protein","Natural Energy","Iron Rich"],
    weight: "500g • 1kg",
    accent: "#7A1F2B",
    accentSoft: "#F5DDCE",
    image: "https://res.cloudinary.com/axonfbb0/image/upload/v1787390666/kala_chana.png",
    origin: "Madhya Pradesh",
    highlights: ["Desi Variety","Stone Ground Choice","Slow Dried"]
  },
  {
    slug: "sattu",
    name: "Sattu",
    hindi: "सत्तू",
    category: "Roasted Gram Flour",
    description: "Traditional nourishment for modern lifestyles — golden, protein-packed and instantly energising.",
    benefits: ["Protein Rich","Energy Packed","Gut Friendly"],
    weight: "300g • 600g",
    accent: "#E97824",
    accentSoft: "#FBE9CF",
    image: "https://res.cloudinary.com/axonfbb0/image/upload/v1787390685/sattu.png",
    origin: "Bihar • Uttar Pradesh",
    highlights: ["Chana Sattu","Wood-Roasted","Fine Sieved"]
  },
];
