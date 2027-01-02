export type ParcelCategory = "mix" | "candle";

export interface ParcelSubOption {
  label: string;
  price: number;
  contents: string;
  boxSpec: string;
  savings?: string;
}

export interface ParcelVariant {
  id: string;
  name: string;
  subtitle: string;
  category: ParcelCategory;
  badge: string;
  badgeTone: "sage" | "gold" | "emerald";
  price: number;
  priceLabel?: string;
  image: string;
  boxModel: string;
  dimensions: string;
  courierLabel: string;
  courierSafeRegular: boolean;
  items: string[];
  highlight: string;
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
  image: string;
  note: string;
}

export interface CustomPackagingOption {
  id: string;
  name: string;
  capacity: string;
  price: number;
  desc: string;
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
    name: "Paket Teduh Duo (1+1)",
    subtitle: "1 Minuman + 1 Scented Candle",
    category: "mix",
    badge: "Baru • Mulai Rp 85rb",
    badgeTone: "gold",
    price: 85000,
    priceLabel: "Rp 85.000 – Rp 145.000",
    image: "/parcel/varian-0-teduh-1minuman-1lilin.jpg",
    boxModel: "Compact Gable Window Box",
    dimensions: "17 × 9,5 × 15 cm",
    courierLabel: "Instan / DIY Ekspedisi",
    courierSafeRegular: true,
    items: [
      "1× Kopi Susu Matchya 500 ml (RTD atau DIY Kit ekspedisi)",
      "1× Scented Candle pilihan (Pintu Masjid / Bulan Sabit / Tabung / Amber Jar)",
      "Box Gable Window krem-sage, sekat tengah, pita satin & hangtag",
    ],
    highlight:
      "Paket kolaborasi paling ringkas dan ramah kantong dengan 3 pilihan lilin dalam 1 siluet box kompak.",
    savingsNote: "Hemat Rp 18.000 – Rp 23.000 vs beli satuan",
    subOptions: [
      {
        label: "Teduh Mini (Pintu / Bulan Sabit)",
        price: 85000,
        contents: "Kopi Susu 500 ml + 1× Candle Pintu Masjid atau Bulan Sabit",
        boxSpec: "Gable Window 17 × 9,5 × 15 cm",
        savings: "Hemat Rp 18.000",
      },
      {
        label: "Teduh Tabung",
        price: 99000,
        contents: "Kopi Susu 500 ml + 1× Candle Tabung (Ø8 × 7,5 cm)",
        boxSpec: "Gable Window 17 × 9,5 × 15 cm",
        savings: "Hemat Rp 19.000",
      },
      {
        label: "Teduh Classic (Amber Jar 250 ml)",
        price: 145000,
        contents: "Kopi Susu 500 ml + 1× Amber Jar 250 ml (kaca)",
        boxSpec: "Gable Window 17 × 9,5 × 15 cm + honeycomb wrap",
        savings: "Hemat Rp 23.000",
      },
      {
        label: "Teduh 1L Tall (Botol 1 Liter + Amber Jar)",
        price: 175000,
        contents: "Kopi Susu 1 Liter + 1× Amber Jar 250 ml (kaca)",
        boxSpec: "Tall Gable Window 18,5 × 10 × 27 cm",
        savings: "Hemat Rp 23.000",
      },
    ],
  },
  {
    id: "paket-sinar",
    name: "Paket Sinar",
    subtitle: "Kopi Susu 500 ml + 2 Lilin Ikonik Lebaran",
    category: "mix",
    badge: "Favorit Kantor",
    badgeTone: "sage",
    price: 120000,
    image: "/parcel/varian-1-sinar-120k.jpg",
    boxModel: "Gable Handle Window Box",
    dimensions: "21 × 10 × 16 cm",
    courierLabel: "Instan / DIY Ekspedisi",
    courierSafeRegular: true,
    items: [
      "1× Kopi Susu Matchya 500 ml (RTD dingin atau DIY Kit)",
      "1× Scented Candle Bulan Sabit Masjid (Ø9 × 3 cm)",
      "1× Scented Candle Pintu Masjid (10 × 7 × 2,5 cm)",
      "2× Inner box satuan mika + shredded paper + pita sage + kartu ucapan",
    ],
    highlight:
      "Tampak meriah di harga terjangkau karena langsung memadukan 1 minuman dan 2 siluet lilin khas Idul Fitri.",
    savingsNote: "Hemat Rp 5.000 vs beli satuan + box",
  },
  {
    id: "paket-harmoni",
    name: "Paket Harmoni",
    subtitle: "Kopi Susu 500 ml + Amber Jar + Pintu Masjid",
    category: "mix",
    badge: "Best Seller",
    badgeTone: "gold",
    price: 175000,
    image: "/parcel/varian-2-harmoni-175k.jpg",
    boxModel: "Sage-Kraft Mailer Gift Box",
    dimensions: "24 × 20 × 11 cm",
    courierLabel: "Instan / DIY Ekspedisi",
    courierSafeRegular: true,
    items: [
      "1× Kopi Susu Matchya 500 ml (RTD dingin atau DIY Kit)",
      "1× Scented Candle Amber Jar Kaca 250 ml (balut honeycomb)",
      "1× Scented Candle Pintu Masjid dalam inner display box",
      "Box buka-atas cetak motif Lebaran di tutup dalam, 3 sekat presisi & kartu ucapan",
    ],
    highlight:
      "Pilihan paling seimbang — sudah termasuk Amber Jar kaca premium dengan momen unboxing elegan dan kokoh untuk ekspedisi.",
    savingsNote: "Hemat Rp 25.000 vs beli satuan + box",
  },
  {
    id: "raya-signature-box",
    name: "Raya Signature Box",
    subtitle: "Koleksi Lengkap 5 Produk dalam Box 2 Tingkat",
    category: "mix",
    badge: "Lengkap 5 Item",
    badgeTone: "sage",
    price: 250000,
    image: "/parcel/varian-3-raya-signature-250k.jpg",
    boxModel: "Window Handle Box 2-Tier",
    dimensions: "31 × 15 × 31 cm",
    courierLabel: "Instan / DIY Ekspedisi",
    courierSafeRegular: true,
    items: [
      "1× Kopi Susu Matchya 1 Liter (slot vertikal kiri)",
      "1× Scented Candle Amber Jar Kaca 250 ml",
      "1× Scented Candle Tabung (Ø8 × 7,5 cm)",
      "1× Candle Pintu Masjid + 1× Candle Bulan Sabit Masjid",
      "Box jendela kubah masjid + sekat 2 tingkat + pita sage & kartu Eid Mubarak",
    ],
    highlight:
      "Menampilkan seluruh 5 koleksi terbaik Matchya × Flourish dalam 1 bingkisan keluarga & VIP yang tertata rapi.",
    savingsNote: "Hemat Rp 52.000 vs beli satuan + box",
  },
  {
    id: "raya-signature-rotan",
    name: "Raya Signature — Tas Rotan",
    subtitle: "Edisi Prestige Reusable + Ornamen Bunga Kering",
    category: "mix",
    badge: "Prestige • Reusable",
    badgeTone: "gold",
    price: 275000,
    image: "/parcel/varian-tas-rotan-signature.jpg",
    boxModel: "Tas Rotan Kotak Tangkai Lipat",
    dimensions: "28 × 16 × 22 cm",
    courierLabel: "Instan / DIY Ekspedisi",
    courierSafeRegular: true,
    items: [
      "Lengkap 5 produk: Kopi Susu 1 L + Amber Jar + Tabung + Pintu Masjid + Bulan Sabit",
      "Tas rotan natural bertangkai lipat yang dapat dipakai ulang penerima",
      "Sabuk kain linen 'Matchya × Flourish', pita sage, bunga kering eucalyptus & bunny tail",
      "Hangtag kayu ukir laser & charm kayu bulan sabit + outer dus ekspedisi",
    ],
    highlight:
      "Bingkisan kelas VIP berkesan hangat dan tahan lama—tas rotan tetap cantik digunakan kembali selepas Lebaran.",
    savingsNote: "Hemat Rp 54.000 vs satuan + upgrade rotan",
  },
  {
    id: "cahaya-duo",
    name: "Cahaya Duo (2 Lilin)",
    subtitle: "Khusus Lilin • 100% Anti-Basi",
    category: "candle",
    badge: "100% Anti-Basi",
    badgeTone: "emerald",
    price: 65000,
    priceLabel: "Rp 65.000 / Rp 120.000",
    image: "/parcel/parcel-lilin-2pcs-duo.jpg",
    boxModel: "Sliding Drawer Twin-Window",
    dimensions: "19 × 12 × 5 cm",
    courierLabel: "Semua Ekspedisi Nasional",
    courierSafeRegular: true,
    items: [
      "1× Candle Bulan Sabit Masjid + 1× Candle Pintu Masjid",
      "Drawer box laci geser dengan 2 jendela mika bening & shredded paper",
      "Kartu 'Candle Care Tips' + pita satin sage + outer dus kirim",
    ],
    highlight:
      "Ringan, super pipih (1 kg muat 2–3 box!), ideal untuk souvenir kantor, guru, tetangga, dan kiriman luar pulau.",
    subOptions: [
      {
        label: "Cahaya Duo Mini (2 Lilin Cetakan)",
        price: 65000,
        contents: "Bulan Sabit Masjid + Pintu Masjid dalam Drawer Box 19×12×5 cm",
        boxSpec: "Drawer Box Twin-Window 19 × 12 × 5 cm",
      },
      {
        label: "Cahaya Classic (Amber Jar + Pintu Masjid)",
        price: 120000,
        contents: "Amber Jar Kaca 250 ml + Candle Pintu Masjid",
        boxSpec: "Compact Mailer Box 20 × 13 × 10 cm",
      },
    ],
  },
  {
    id: "serene-trio",
    name: "Serene Trio (3 Lilin)",
    subtitle: "Khusus Lilin • Best Seller Ekspedisi",
    category: "candle",
    badge: "Best Seller Lilin",
    badgeTone: "emerald",
    price: 135000,
    priceLabel: "Rp 135.000 (Opsi Tanpa Kaca Rp 95rb)",
    image: "/parcel/parcel-lilin-3pcs-trio.jpg",
    boxModel: "Sage-Kraft Mailer 3 Sekat",
    dimensions: "24 × 16 × 10 cm",
    courierLabel: "Semua Ekspedisi Nasional",
    courierSafeRegular: true,
    items: [
      "1× Amber Jar Kaca 250 ml (balut honeycomb kraft)",
      "1× Bulan Sabit Masjid + 1× Pintu Masjid dalam tray & shredded paper",
      "Box Mailer sage-kraft 3 sekat + pita satin + kartu Eid Mubarak & Candle Care",
    ],
    highlight:
      "Kombinasi favorit pengiriman jarak jauh—0% risiko basi dengan tampilan mewah langsung saat tutup dibuka.",
    savingsNote: "Hemat Rp 27.000 vs beli satuan + box",
    subOptions: [
      {
        label: "Serene Trio Classic (Dengan Amber Jar)",
        price: 135000,
        contents: "Amber Jar 250 ml + Bulan Sabit + Pintu Masjid",
        boxSpec: "Mailer Sage-Kraft 24 × 16 × 10 cm",
        savings: "Hemat Rp 27.000",
      },
      {
        label: "Serene Trio Anti-Pecah (3 Lilin Cetakan)",
        price: 95000,
        contents: "Candle Tabung + Pintu Masjid + Bulan Sabit (tanpa kaca)",
        boxSpec: "Mailer Sage-Kraft 24 × 15 × 9 cm",
        savings: "Hemat Rp 15.000",
      },
    ],
  },
  {
    id: "sanctuary-quartet",
    name: "Raya Sanctuary Quartet (4 Lilin)",
    subtitle: "Seluruh 4 Koleksi Lilin Flourish Lengkap",
    category: "candle",
    badge: "Lengkap 4 Lilin",
    badgeTone: "emerald",
    price: 185000,
    priceLabel: "Box Rp 185.000 / Rotan Rp 215.000",
    image: "/parcel/parcel-lilin-4pcs-quartet.jpg",
    boxModel: "Mailer 4 Sekat / Tas Rotan Mini",
    dimensions: "25×20×11 cm / Rotan 24×15×15 cm",
    courierLabel: "Semua Ekspedisi Nasional",
    courierSafeRegular: true,
    items: [
      "1× Amber Jar 250 ml + 1× Candle Tabung (Ø8 × 7,5 cm)",
      "1× Candle Pintu Masjid + 1× Candle Bulan Sabit Masjid",
      "Pilihan kemasan: Box Mailer 4 sekat silang atau Tas Rotan Mini berornamen",
      "Kartu Eid Mubarak + Kartu Candle Care + outer dus double-wall",
    ],
    highlight:
      "Paket kolektor khusus pecinta aromaterapi—aman dikirim ke seluruh Indonesia tanpa kekhawatiran kedaluwarsa.",
    savingsNote: "Hemat Rp 27.000 vs beli satuan + box",
    subOptions: [
      {
        label: "Edisi Box Mailer 4 Sekat",
        price: 185000,
        contents: "4 Lilin Lengkap dalam Box Mailer 25 × 20 × 11 cm + sekat silang",
        boxSpec: "Mailer Sage-Kraft 25 × 20 × 11 cm",
        savings: "Hemat Rp 27.000",
      },
      {
        label: "Edisi Tas Rotan Mini Berornamen",
        price: 215000,
        contents: "4 Lilin Lengkap dalam Tas Rotan Mini 24×15×15 cm + bunga kering & hangtag kayu",
        boxSpec: "Tas Rotan Tangkai Lipat 24 × 15 × 15 cm",
        savings: "Hemat Rp 34.000",
      },
    ],
  },
];

export const SINGLE_PRODUCTS: SingleProduct[] = [
  {
    id: "kopi-1l",
    name: "Kopi Susu Matchya 1 Liter",
    brand: "Matchya",
    category: "drink",
    size: "T 25 × Ø 7,5 cm (RTD / DIY Kit)",
    price: 80000,
    image: "/parcel/minuman-ekspedisi-diy-kit.jpg",
    note: "Tersedia versi siap minum (Instan) atau DIY Kit konsentrat + UHT (Ekspedisi).",
  },
  {
    id: "kopi-500ml",
    name: "Kopi Susu Matchya 500 ml",
    brand: "Matchya",
    category: "drink",
    size: "T 13 cm (RTD / DIY Kit)",
    price: 50000,
    image: "/parcel/varian-0-teduh-1minuman-1lilin.jpg",
    note: "Ukuran favorit personal/keluarga kecil, segel induction + shrink band.",
  },
  {
    id: "amber-jar",
    name: "Scented Candle Amber Jar 250 ml",
    brand: "Flourish",
    category: "candle",
    size: "Ø 7 × T 9 cm (Gelas Kaca)",
    price: 90000,
    image: "/parcel/varian-2-harmoni-175k.jpg",
    note: "100% soy wax dengan tutup hitam doff, dikemas honeycomb + inner box.",
  },
  {
    id: "candle-tabung",
    name: "Scented Candle Tabung Pillar",
    brand: "Flourish",
    category: "candle",
    size: "Ø 8 × T 7,5 cm",
    price: 40000,
    image: "/parcel/varian-3-raya-signature-250k.jpg",
    note: "Lilin silinder gading estetik dalam shrink wrap & inner box jendela.",
  },
  {
    id: "candle-pintu",
    name: "Scented Candle Pintu Masjid",
    brand: "Flourish",
    category: "candle",
    size: "10 × 7 × 2,5 cm",
    price: 25000,
    image: "/parcel/parcel-lilin-2pcs-duo.jpg",
    note: "Siluet gerbang masjid khas Lebaran, aman di inner box pipih beralas shredded paper.",
  },
  {
    id: "candle-bulan",
    name: "Scented Candle Bulan Sabit Masjid",
    brand: "Flourish",
    category: "candle",
    size: "Ø 9 × 3 cm",
    price: 22000,
    image: "/parcel/parcel-lilin-2pcs-duo.jpg",
    note: "Detail kubah masjid di dalam bulan sabit, cocok untuk hadiah & dekorasi meja.",
  },
];

export const CUSTOM_PACKAGING_OPTIONS: CustomPackagingOption[] = [
  {
    id: "box-small",
    name: "Custom Box Small (Gable / Drawer)",
    capacity: "Muat 2–3 item (maks. botol 500 ml)",
    price: 28000,
    desc: "Termasuk pita satin sage, kartu Eid Mubarak, inner proteksi & outer dus kirim.",
  },
  {
    id: "box-medium",
    name: "Custom Box Medium (Mailer Sage-Kraft)",
    capacity: "Muat 3–4 item + sekat presisi",
    price: 35000,
    desc: "Box buka-atas cetak motif Lebaran + pita + kartu ucapan + proteksi ekspedisi.",
  },
  {
    id: "box-large",
    name: "Custom Box Large (Window 31×15×31 cm)",
    capacity: "Muat 4–6 item (termasuk botol 1 Liter)",
    price: 45000,
    desc: "Box jendela kubah 2 tingkat + handle + pita sage + kartu + outer dus double-wall.",
  },
  {
    id: "tas-rotan",
    name: "Upgrade Tas Rotan Berornamen",
    capacity: "Reusable • Muat 3–5 item",
    price: 72000,
    desc: "Tas rotan tangkai lipat + sabuk linen + bunga kering + hangtag kayu + outer dus.",
  },
];

export const SHIPPING_SAFETY_CARDS = [
  {
    title: "DIY Kopi Susu Kit (Ekspedisi Reguler 2–4 Hari)",
    badge: "JNE • J&T • SiCepat",
    image: "/parcel/minuman-ekspedisi-diy-kit.jpg",
    desc: "Untuk pengiriman luar kota reguler, kopi susu dikirim terpisah sebagai konsentrat kopi gula aren tersegel rapat + kotak Susu UHT pabrik yang dibalut paper sleeve 'Matchya — Fresh Milk Pairing' & kartu Cara Racik. 100% anti-basi dan tetap estetik.",
  },
  {
    title: "Pouch Termal Kanvas Estetik (Kurir ≤ 24 Jam)",
    badge: "Instan • Sameday • Paxel",
    image: "/parcel/minuman-ekspedisi-thermal-estetik.jpg",
    desc: "Untuk kopi susu siap minum (RTD), tersedia opsi Pouch Termal Kain Kanvas krem-sage berlogo 'Matchya' dengan lapisan foil & 2 ice gel tersembunyi di dalam. Tidak terlihat seperti plastik foil biasa dan dapat dipakai ulang (add-on +Rp 35.000).",
  },
  {
    title: "SOP 4 Lapis Proteksi Anti Pecah & Patah",
    badge: "Double-Wall Outer Box",
    image: "/parcel/panduan-kemasan-aman-ekspedisi.jpg",
    desc: "Setiap lilin cetakan dibungkus shrink wrap + inner box beralas shredded paper padat, Amber Jar dibalut honeycomb wrap 2–3 lapis & dipisah sekat kardus, lalu seluruh box/tas rotan masuk outer dus double-wall berstiker Fragile.",
  },
];

export const SIGNATURE_COLLECTIONS = [
  {
    name: "Bouquet Candle",
    subtitle: "Rangkaian bunga lilin beraroma lembut untuk kado spesial",
    image: "/close-bouquet.jpeg",
  },
  {
    name: "Mini Series",
    subtitle: "Ukuran ringkas untuk meja kerja, kamar tidur, atau souvenir",
    image: "/mini.jpeg",
  },
  {
    name: "Dessert & Matcha",
    subtitle: "Terinspirasi minuman & dessert hangat bergaya kafe",
    image: "/matcha-cloud.jpeg",
  },
  {
    name: "Bloom Box",
    subtitle: "Kotak hadiah premium berisi komposisi lilin artistik",
    image: "/bloom-box.jpeg",
  },
];

export const FRAGRANCE_NOTES = [
  {
    name: "Floral Garden",
    notes: "Jasmine • White Tea • Soft Peony",
    image: "/grab-bouquet-white.jpeg",
  },
  {
    name: "Warm Sandalwood",
    notes: "Sandalwood • Cedar • Soft Musk",
    image: "/room.png",
  },
  {
    name: "Roasted Coffee",
    notes: "Arabica Bean • Palm Sugar • Warm Cream",
    image: "/matcha.jpeg",
  },
  {
    name: "Sweet Matcha & Vanilla",
    notes: "Ceremonial Matcha • Milk • Vanilla Bean",
    image: "/matcha-cloud.jpeg",
  },
];
