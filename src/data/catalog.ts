export type ParcelCategory = "mix" | "candle";

export type DrinkFlavor = "Kopi Susu Aren" | "Matcha Latte" | "Earl Grey Milktea";

export const DRINK_FLAVORS: DrinkFlavor[] = [
  "Kopi Susu Aren",
  "Matcha Latte",
  "Earl Grey Milktea",
];

export interface ParcelSubOption {
  label: string;
  price: number;
  items: string[];
  boxSpec: string;
  savings?: string;
}

export interface ParcelVariant {
  id: string;
  name: string;
  shortDesc: string;
  category: ParcelCategory;
  tag?: string;
  price: number;
  priceLabel?: string;
  image: string;
  boxSpec: string;
  delivery: string;
  items: string[];
  savingsNote?: string;
  subOptions?: ParcelSubOption[];
}

export interface SingleProduct {
  id: string;
  name: string;
  brand: "Matchya" | "Flourish";
  category: "drink" | "candle";
  size: string;
  price: number;
}

export interface CustomPackagingOption {
  id: string;
  name: string;
  capacity: string;
  price: number;
}

export const INSTAGRAM = {
  flourish: {
    handle: "@flourish.bynad",
    url: "https://www.instagram.com/flourish.bynad/",
  },
  matchya: {
    handle: "@matchyataste",
    url: "https://www.instagram.com/matchyataste/",
  },
};

export const WHATSAPP = {
  phone: "6285117823836",
  display: "+62 851-1782-3836",
};

export const STORE_INFO = {
  origin: "Parung Panjang, Kab. Bogor 16360",
  samedayHours: "09.00 – 14.00 WIB",
  instantHours: "09.00 – 16.00 WIB",
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP.phone}?text=${encodeURIComponent(message)}`;
}

export function formatIDR(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export const PARCEL_VARIANTS: ParcelVariant[] = [
  {
    id: "teduh-duo",
    name: "Teduh Duo (1+1)",
    shortDesc: "1 Minuman 500 ml / 1 L + 1 Scented Candle",
    category: "mix",
    tag: "Baru",
    price: 85000,
    priceLabel: "Mulai Rp 85.000",
    image: "/parcel/varian-0-teduh-1minuman-1lilin.jpg",
    boxSpec: "Gable Window 17×9,5×15 cm",
    delivery: "Instan & Same-Day",
    items: [
      "1× Minuman Matchya 500 ml",
      "1× Candle Pintu / Bulan Sabit",
      "Box Gable, pita & kartu ucapan",
    ],
    savingsNote: "Hemat hingga Rp 23rb",
    subOptions: [
      {
        label: "Mini",
        price: 85000,
        items: [
          "1× Minuman Matchya 500 ml",
          "1× Candle Pintu Masjid / Bulan Sabit",
          "Box Gable, pita & kartu ucapan",
        ],
        boxSpec: "Gable Window 17×9,5×15 cm",
        savings: "Hemat Rp 18rb",
      },
      {
        label: "Tabung",
        price: 99000,
        items: [
          "1× Minuman Matchya 500 ml",
          "1× Candle Tabung (Ø8×7,5 cm)",
          "Box Gable, pita & kartu ucapan",
        ],
        boxSpec: "Gable Window 17×9,5×15 cm",
        savings: "Hemat Rp 19rb",
      },
      {
        label: "Amber Jar",
        price: 145000,
        items: [
          "1× Minuman Matchya 500 ml",
          "1× Amber Jar Kaca 250 ml",
          "Box Gable, honeycomb & kartu ucapan",
        ],
        boxSpec: "Gable Window 17×9,5×15 cm",
        savings: "Hemat Rp 23rb",
      },
      {
        label: "1L Tall",
        price: 175000,
        items: [
          "1× Minuman Matchya 1 Liter",
          "1× Amber Jar Kaca 250 ml",
          "Tall Gable Box, pita & kartu ucapan",
        ],
        boxSpec: "Tall Gable 18,5×10×27 cm",
        savings: "Hemat Rp 23rb",
      },
    ],
  },
  {
    id: "paket-sinar",
    name: "Paket Sinar",
    shortDesc: "1 Minuman 500 ml + 2 Lilin Lebaran",
    category: "mix",
    tag: "Favorit Kantor",
    price: 120000,
    image: "/parcel/varian-1-sinar-120k.jpg",
    boxSpec: "Gable Window 21×10×16 cm",
    delivery: "Instan & Same-Day",
    items: [
      "1× Minuman Matchya 500 ml",
      "1× Candle Bulan Sabit Masjid",
      "1× Candle Pintu Masjid",
      "Box Gable, inner mika, pita & kartu",
    ],
    savingsNote: "Hemat Rp 5rb",
  },
  {
    id: "paket-harmoni",
    name: "Paket Harmoni",
    shortDesc: "1 Minuman 500 ml + Amber Jar + Pintu Masjid",
    category: "mix",
    tag: "Best Seller",
    price: 175000,
    image: "/parcel/varian-2-harmoni-175k.jpg",
    boxSpec: "Mailer Box 24×20×11 cm",
    delivery: "Instan & Same-Day",
    items: [
      "1× Minuman Matchya 500 ml",
      "1× Amber Jar Kaca 250 ml",
      "1× Candle Pintu Masjid",
      "Mailer Box 3 sekat, pita & kartu",
    ],
    savingsNote: "Hemat Rp 25rb",
  },
  {
    id: "raya-signature-box",
    name: "Raya Signature Box",
    shortDesc: "Minuman 1 Liter + 4 Lilin Lengkap",
    category: "mix",
    tag: "Lengkap 5 Item",
    price: 250000,
    image: "/parcel/varian-3-raya-signature-250k.jpg",
    boxSpec: "Window Box 2-Tier 31×15×31 cm",
    delivery: "Instan & Same-Day",
    items: [
      "1× Minuman Matchya 1 Liter",
      "1× Amber Jar 250 ml + 1× Candle Tabung",
      "1× Pintu Masjid + 1× Bulan Sabit",
      "Box jendela 2 tingkat, pita & kartu",
    ],
    savingsNote: "Hemat Rp 52rb",
  },
  {
    id: "raya-signature-rotan",
    name: "Raya Signature Rotan",
    shortDesc: "5 Item Lengkap dalam Tas Rotan Reusable",
    category: "mix",
    tag: "Prestige",
    price: 275000,
    image: "/parcel/varian-tas-rotan-signature.jpg",
    boxSpec: "Tas Rotan 28×16×22 cm",
    delivery: "Instan & Same-Day",
    items: [
      "1× Minuman Matchya 1 Liter + 4 Lilin Lengkap",
      "Tas rotan tangkai lipat reusable",
      "Sabuk linen, bunga kering & hangtag kayu",
    ],
    savingsNote: "Hemat Rp 54rb",
  },
  {
    id: "cahaya-duo",
    name: "Cahaya Duo",
    shortDesc: "2 Scented Candle • Siap Ekspedisi",
    category: "candle",
    tag: "Ekspedisi",
    price: 65000,
    priceLabel: "Mulai Rp 65.000",
    image: "/parcel/parcel-lilin-2pcs-duo.jpg",
    boxSpec: "Drawer Box 19×12×5 cm",
    delivery: "Ekspedisi Nasional",
    items: [
      "1× Candle Bulan Sabit Masjid",
      "1× Candle Pintu Masjid",
      "Drawer box, kartu Candle Care & outer dus",
    ],
    subOptions: [
      {
        label: "Duo Mini",
        price: 65000,
        items: [
          "1× Candle Bulan Sabit Masjid",
          "1× Candle Pintu Masjid",
          "Drawer box twin-window & outer dus",
        ],
        boxSpec: "Drawer Box 19×12×5 cm",
      },
      {
        label: "Duo Classic",
        price: 120000,
        items: [
          "1× Amber Jar Kaca 250 ml",
          "1× Candle Pintu Masjid",
          "Compact Mailer Box & outer dus",
        ],
        boxSpec: "Mailer Box 20×13×10 cm",
      },
    ],
  },
  {
    id: "serene-trio",
    name: "Serene Trio",
    shortDesc: "3 Scented Candle • Siap Kirim Luar Kota",
    category: "candle",
    tag: "Best Seller",
    price: 135000,
    priceLabel: "Rp 95rb / Rp 135rb",
    image: "/parcel/parcel-lilin-3pcs-trio.jpg",
    boxSpec: "Mailer Box 24×16×10 cm",
    delivery: "Ekspedisi Nasional",
    items: [
      "1× Amber Jar Kaca 250 ml",
      "1× Bulan Sabit + 1× Pintu Masjid",
      "Mailer 3 sekat, kartu & outer dus",
    ],
    savingsNote: "Hemat Rp 27rb",
    subOptions: [
      {
        label: "Classic (Amber Jar)",
        price: 135000,
        items: [
          "1× Amber Jar Kaca 250 ml",
          "1× Bulan Sabit + 1× Pintu Masjid",
          "Mailer 3 sekat, honeycomb & outer dus",
        ],
        boxSpec: "Mailer Box 24×16×10 cm",
        savings: "Hemat Rp 27rb",
      },
      {
        label: "Tanpa Kaca",
        price: 95000,
        items: [
          "1× Candle Tabung",
          "1× Bulan Sabit + 1× Pintu Masjid",
          "Mailer 3 sekat & outer dus",
        ],
        boxSpec: "Mailer Box 24×15×9 cm",
        savings: "Hemat Rp 15rb",
      },
    ],
  },
  {
    id: "sanctuary-quartet",
    name: "Sanctuary Quartet",
    shortDesc: "4 Koleksi Lilin Flourish Lengkap",
    category: "candle",
    tag: "4 Lilin",
    price: 185000,
    priceLabel: "Rp 185rb / Rp 215rb",
    image: "/parcel/parcel-lilin-4pcs-quartet.jpg",
    boxSpec: "Mailer 25×20×11 / Rotan 24×15×15 cm",
    delivery: "Ekspedisi Nasional",
    items: [
      "Amber Jar 250 ml + Candle Tabung",
      "Pintu Masjid + Bulan Sabit",
      "Kartu Eid, Candle Care & outer dus",
    ],
    savingsNote: "Hemat hingga Rp 34rb",
    subOptions: [
      {
        label: "Box Mailer",
        price: 185000,
        items: [
          "4 Lilin Lengkap (Jar, Tabung, Pintu, Bulan)",
          "Box Mailer 4 sekat silang",
          "Kartu Eid, Candle Care & outer dus",
        ],
        boxSpec: "Mailer Box 25×20×11 cm",
        savings: "Hemat Rp 27rb",
      },
      {
        label: "Tas Rotan Mini",
        price: 215000,
        items: [
          "4 Lilin Lengkap (Jar, Tabung, Pintu, Bulan)",
          "Tas Rotan Mini + bunga kering & hangtag kayu",
          "Kartu Eid, Candle Care & outer dus",
        ],
        boxSpec: "Tas Rotan Mini 24×15×15 cm",
        savings: "Hemat Rp 34rb",
      },
    ],
  },
];

export const SINGLE_PRODUCTS: SingleProduct[] = [
  {
    id: "drink-1l",
    name: "Minuman Matchya 1 Liter",
    brand: "Matchya",
    category: "drink",
    size: "Matcha Latte / Earl Grey Milktea / Kopi Susu Aren",
    price: 80000,
  },
  {
    id: "drink-500ml",
    name: "Minuman Matchya 500 ml",
    brand: "Matchya",
    category: "drink",
    size: "Matcha Latte / Earl Grey Milktea / Kopi Susu Aren",
    price: 50000,
  },
  {
    id: "amber-jar",
    name: "Amber Jar Candle 250 ml",
    brand: "Flourish",
    category: "candle",
    size: "Gelas kaca • Ø7 × 9 cm",
    price: 90000,
  },
  {
    id: "candle-tabung",
    name: "Candle Tabung Pillar",
    brand: "Flourish",
    category: "candle",
    size: "Ø8 × 7,5 cm",
    price: 40000,
  },
  {
    id: "candle-pintu",
    name: "Candle Pintu Masjid",
    brand: "Flourish",
    category: "candle",
    size: "10 × 7 × 2,5 cm",
    price: 25000,
  },
  {
    id: "candle-bulan",
    name: "Candle Bulan Sabit",
    brand: "Flourish",
    category: "candle",
    size: "Ø9 × 3 cm",
    price: 22000,
  },
];

export const CUSTOM_PACKAGING_OPTIONS: CustomPackagingOption[] = [
  {
    id: "box-small",
    name: "Box Small",
    capacity: "2–3 item (maks. botol 500 ml)",
    price: 28000,
  },
  {
    id: "box-medium",
    name: "Box Medium",
    capacity: "3–4 item + sekat",
    price: 35000,
  },
  {
    id: "box-large",
    name: "Box Large",
    capacity: "4–6 item (muat 1 Liter)",
    price: 45000,
  },
  {
    id: "tas-rotan",
    name: "Tas Rotan",
    capacity: "3–5 item • reusable + ornamen",
    price: 72000,
  },
];

export const SHIPPING_CARDS = [
  {
    title: "Paket Minuman Segar",
    badge: "Khusus Instan & Same-Day",
    image: "/parcel/minuman-ekspedisi-thermal-estetik.jpg",
    desc: "Matcha Latte, Earl Grey Milktea, dan Kopi Susu Aren dikirim dingin siap minum dengan segel rapat. Tersedia add-on Pouch Termal Kanvas + Ice Gel (+Rp 35rb).",
  },
  {
    title: "Paket Khusus Lilin",
    badge: "Ekspedisi Seluruh Indonesia",
    image: "/parcel/panduan-kemasan-lilin-ekspedisi.jpg",
    desc: "Aman kirim jarak jauh. Dilapisi shrink wrap, inner box, honeycomb wrap, sekat kardus presisi, dan outer box double-wall.",
  },
];

export interface MatchyaFlavorItem {
  name: string;
  category: "Matcha" | "Milktea" | "Coffee";
  tastingNote: string;
  image: string;
}

export const MATCHYA_FLAVORS: MatchyaFlavorItem[] = [
  {
    name: "Matcha Latte",
    category: "Matcha",
    tastingNote: "Earthy matcha lembut berpadu susu creamy dengan rasa seimbang.",
    image: "/matchya/botol-matcha-latte.jpg",
  },
  {
    name: "Earl Grey Milktea",
    category: "Milktea",
    tastingNote: "Seduhan coldbrew teh Earl Grey bergamot harum yang lembut dan creamy.",
    image: "/matchya/botol-earlgrey-milktea.jpg",
  },
  {
    name: "Kopi Susu Aren",
    category: "Coffee",
    tastingNote: "Kopi bold berpadu manis karamel gula aren asli yang hangat.",
    image: "/matchya/botol-kopi-susu-aren.jpg",
  },
];

export interface SignatureCollectionItem {
  name: string;
  subtitle: string;
  image: string;
}

export const SIGNATURE_COLLECTIONS: SignatureCollectionItem[] = [
  {
    name: "Beauty in a Box",
    subtitle: "Flower scented candle di dalam bloom box",
    image: "/flourish/beauty-in-a-box.jpg",
  },
  {
    name: "Big Bouquet",
    subtitle: "Flower scented candle dalam bentuk bouquet besar",
    image: "/flourish/big-bouquet.jpg",
  },
  {
    name: "Simple Bouquet",
    subtitle: "Flower scented candle dalam bentuk bouquet simple",
    image: "/flourish/simple-bouquet.jpg",
  },
  {
    name: "Latte / Ade Candle",
    subtitle: "Scented candle berbentuk minuman latte",
    image: "/flourish/latte-candle.jpg",
  },
  {
    name: "Special Bloombox",
    subtitle: "Simple bloombox dengan flower scented candle",
    image: "/flourish/special-bloombox.jpg",
  },
  {
    name: "Mini Series",
    subtitle: "Lilin bunga mini untuk meja kerja & souvenir",
    image: "/mini.jpeg",
  },
];

export const FRAGRANCE_NOTES = [
  {
    name: "Floral Garden",
    image: "https://images.pexels.com/photos/530651/pexels-photo-530651.jpeg",
  },
  {
    name: "Sandalwood",
    image: "https://images.pexels.com/photos/15387681/pexels-photo-15387681.jpeg",
  },
  {
    name: "Coffee",
    image: "https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg",
  },
  {
    name: "Waffles",
    image: "https://images.pexels.com/photos/2961958/pexels-photo-2961958.jpeg",
  },
];
