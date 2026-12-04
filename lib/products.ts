export type FragranceProduct = {
  id: string;
  name: string;
  brand: string;
  notes: string;
  family: string;
  image: string;
  decantImage: string;
  description: string;
  wear: string;
  badge?: string;
  sizes: { ml: number; price: number }[];
};

export const decantSizes = [5, 10] as const;

// All fragrances are sold as 5 ml and 10 ml decants. LKR prices await input.
// Keep priced sizes empty until confirmed prices can enable checkout.
export const products: FragranceProduct[] = [
  {
    id: "hawas-ice",
    name: "Hawas Ice",
    brand: "Rasasi",
    notes: "Apple, citrus, plum, musk",
    family: "Fresh",
    image: "/images/products/hawas-ice.webp",
    decantImage: "/images/decants/hawas-ice-branded-views.png",
    description: "Crisp apple and bright citrus meet a fruity, aromatic heart. Musk, amber and driftwood give this fresh scent a smooth finish.",
    wear: "For fresh-scent lovers · Everyday & daytime",
    badge: "FRESH & CRISP",
    sizes: [],
  },
  {
    id: "hawas-diva",
    name: "Hawas Diva",
    brand: "Rasasi",
    notes: "Red fruits, lychee, rose, vanilla",
    family: "Floral",
    image: "/images/products/hawas-diva.webp",
    decantImage: "/images/decants/hawas-diva-branded-views.png",
    description: "Juicy red fruits and lychee lead into rose, with a touch of incense and cedar. Vanilla and musk soften the finish into a warm, expressive floral.",
    wear: "For fruity-floral lovers · Evenings & occasions",
    badge: "FRUITY & FLORAL",
    sizes: [],
  },
  {
    id: "khamrah",
    name: "Khamrah",
    brand: "Lattafa",
    notes: "Cinnamon, dates, praline, vanilla",
    family: "Amber",
    image: "/images/products/khamrah.webp",
    decantImage: "/images/decants/khamrah-branded-views.png",
    description: "A warm blend of cinnamon and nutmeg opens into dates and praline. Vanilla, tonka and amber woods give this sweet, spicy fragrance its enveloping character.",
    wear: "For warm, spicy-scent lovers · Evenings & cooler days",
    badge: "WARM & SPICED",
    sizes: [],
  },
  {
    id: "odyssey-marshmallow",
    name: "Odyssey Marshmallow",
    brand: "Armaf",
    notes: "Marshmallow, strawberry, vanilla, praline",
    family: "Gourmand",
    image: "/images/products/odyssey-marshmallow.webp",
    decantImage: "/images/decants/odyssey-marshmallow-branded-views.png",
    description: "Soft marshmallow and juicy fruits meet creamy vanilla and praline. A playful gourmand with a sweet, comforting finish for those drawn to dessert-like scents.",
    wear: "For sweet-scent lovers · Casual days & date nights",
    badge: "SOFT & SWEET",
    sizes: [],
  },
];

export const collections = [
  {
    title: "Fresh by Nature",
    subtitle: "Meet the crisp side of Hawas Ice",
    image: products[0].image,
    family: "Fresh",
  },
  {
    title: "The Evening Edit",
    subtitle: "Discover the warmth of Khamrah",
    image: products[2].image,
    family: "Amber",
  },
  {
    title: "Something Sweet",
    subtitle: "A softer side with Odyssey Marshmallow",
    image: products[3].image,
    family: "Gourmand",
  },
];

export const brands = ["RASASI", "LATTAFA", "ARMAF"];
export const scentFamilies = ["All scents", ...Array.from(new Set(products.map((product) => product.family)))];
