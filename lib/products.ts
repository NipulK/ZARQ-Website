export type FragranceProduct = {
  id: string;
  name: string;
  brand: string;
  notes: string;
  family: string;
  image: string;
  badge?: string;
  sizes: { ml: number; price: number }[];
};

// Demonstration inventory and LKR prices; replace with live catalog data later.
export const products: FragranceProduct[] = [
  {
    id: "santal-33",
    name: "Santal 33",
    brand: "Le Labo",
    notes: "Sandalwood, cardamom, leather",
    family: "Woody",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85",
    badge: "BESTSELLER",
    sizes: [
      { ml: 2, price: 2200 },
      { ml: 5, price: 4900 },
      { ml: 10, price: 8900 },
    ],
  },
  {
    id: "baccarat-rouge",
    name: "Baccarat Rouge 540",
    brand: "Maison Francis Kurkdjian",
    notes: "Saffron, amberwood, jasmine",
    family: "Amber",
    image:
      "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=900&q=85",
    badge: "ICONIC",
    sizes: [
      { ml: 2, price: 3200 },
      { ml: 5, price: 7600 },
      { ml: 10, price: 14200 },
    ],
  },
  {
    id: "another-13",
    name: "Another 13",
    brand: "Le Labo",
    notes: "Ambrox, pear, white musk",
    family: "Fresh",
    image:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=85",
    sizes: [
      { ml: 2, price: 2400 },
      { ml: 5, price: 5600 },
      { ml: 10, price: 10400 },
    ],
  },
  {
    id: "oud-satin-mood",
    name: "Oud Satin Mood",
    brand: "Maison Francis Kurkdjian",
    notes: "Oud, rose, violet",
    family: "Oud",
    image:
      "https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=900&q=85",
    badge: "NEW ARRIVAL",
    sizes: [
      { ml: 2, price: 3300 },
      { ml: 5, price: 7900 },
      { ml: 10, price: 14900 },
    ],
  },
  {
    id: "wood-sage-sea-salt",
    name: "Wood Sage & Sea Salt",
    brand: "Jo Malone London",
    notes: "Sea salt, sage, driftwood",
    family: "Fresh",
    image:
      "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=900&q=85",
    sizes: [
      { ml: 2, price: 1700 },
      { ml: 5, price: 3900 },
      { ml: 10, price: 7200 },
    ],
  },
  {
    id: "black-opium",
    name: "Black Opium",
    brand: "Yves Saint Laurent",
    notes: "Black coffee, vanilla, white flowers",
    family: "Floral",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=85",
    sizes: [
      { ml: 2, price: 1500 },
      { ml: 5, price: 3500 },
      { ml: 10, price: 6500 },
    ],
  },
  {
    id: "angels-share",
    name: "Angels' Share",
    brand: "Kilian Paris",
    notes: "Cognac, cinnamon, tonka bean",
    family: "Amber",
    image:
      "https://images.unsplash.com/photo-1595535373192-fc8935bacd89?auto=format&fit=crop&w=900&q=85",
    badge: "CULT FAVOURITE",
    sizes: [
      { ml: 2, price: 2800 },
      { ml: 5, price: 6700 },
      { ml: 10, price: 12600 },
    ],
  },
  {
    id: "gentle-fluidity-gold",
    name: "Gentle Fluidity Gold",
    brand: "Maison Francis Kurkdjian",
    notes: "Vanilla, amber, juniper berries",
    family: "Woody",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=85",
    sizes: [
      { ml: 2, price: 2600 },
      { ml: 5, price: 6200 },
      { ml: 10, price: 11600 },
    ],
  },
];

export const collections = [
  {
    title: "The Scent Edit",
    subtitle: "A little something for every day",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=85",
    family: "Fresh",
  },
  {
    title: "After Dark",
    subtitle: "Leave a lasting impression",
    image:
      "https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=1000&q=85",
    family: "Amber",
  },
  {
    title: "The Oud Chapter",
    subtitle: "Rich, rare and unforgettable",
    image:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1000&q=85",
    family: "Oud",
  },
];

export const brands = [
  "LE LABO",
  "BYREDO",
  "MAISON FRANCIS KURKDJIAN",
  "JO MALONE",
  "KILIAN PARIS",
];
