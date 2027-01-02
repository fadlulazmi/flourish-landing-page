"use client";

import { useState } from "react";
import { Drawer } from "@mantine/core";
import {
  IconLeaf,
  IconFlask,
  IconBottle,
  IconCandle,
  IconBrandInstagram,
  IconMenu2,
  IconFlame,
  IconArrowRight,
} from "@tabler/icons-react";
import ParcelCatalogSection from "@/components/ParcelCatalogSection";
import CustomParcelBuilder from "@/components/CustomParcelBuilder";
import {
  INSTAGRAM,
  SHIPPING_CARDS,
  SIGNATURE_COLLECTIONS,
  MATCHYA_MENU,
  FRAGRANCE_NOTES,
  formatIDR,
} from "@/data/catalog";

const NAV_LINKS = [
  { label: "Parcel Lebaran", href: "#parcel-lebaran", highlight: true },
  { label: "Custom", href: "#custom-parcel" },
  { label: "Pengiriman", href: "#pengiriman" },
  { label: "Koleksi", href: "#collection" },
  { label: "Menu Matchya", href: "#matchya-menu" },
  { label: "Care", href: "#specifications" },
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="bg-[#F8F5EF] min-h-screen text-[#2D2926] w-full">
      {/* Slim Announcement Bar */}
      <div className="bg-[#38523E] text-[#F8F5EF] text-center py-2 px-4 text-xs tracking-wide">
        PO <strong>Parcel Lebaran Matchya × Flourish</strong> • Mulai <strong>Rp 65.000</strong>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-[#F8F5EF]/95 backdrop-blur-md border-b border-[#E5DEC9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3">
            <img
              src="/flourish-logo.jpeg"
              alt="Flourish by Nad"
              className="w-9 h-9 rounded-full object-cover border border-[#DFD7C8]"
            />
            <div>
              <div className="font-editorial text-lg font-bold tracking-wider text-[#38523E] leading-none">
                FLOURISH BY NAD
              </div>
              <div className="text-[10px] tracking-widest text-[#7B4A36] uppercase mt-0.5">
                Scented Candle with Style
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#3A2A20]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={
                  item.highlight
                    ? "px-3.5 py-1.5 rounded-full bg-[#E6EDE4] text-[#38523E] font-semibold hover:bg-[#38523E] hover:text-white transition"
                    : "hover:text-[#38523E] transition"
                }
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={INSTAGRAM.flourish.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#38523E] hover:bg-[#2C4231] text-white text-xs font-semibold transition"
            >
              <IconBrandInstagram size={15} /> {INSTAGRAM.flourish.handle}
            </a>
            <button
              aria-label="Menu"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-[#DFD7C8] bg-white text-[#38523E] cursor-pointer"
            >
              <IconMenu2 size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <Drawer
        opened={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        position="right"
        size="xs"
        title={
          <span className="font-editorial text-xl font-bold text-[#38523E]">
            Flourish by Nad
          </span>
        }
      >
        <div className="flex flex-col gap-2 pt-2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-xl text-sm font-medium text-[#3A2A20] hover:bg-[#E6EDE4]"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-4 mt-2 border-t border-[#E5DEC9] flex flex-col gap-2">
            <a
              href={INSTAGRAM.flourish.url}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-4 rounded-xl bg-[#38523E] text-white text-xs font-semibold flex items-center justify-center gap-2"
            >
              <IconBrandInstagram size={15} /> {INSTAGRAM.flourish.handle}
            </a>
            <a
              href={INSTAGRAM.matchya.url}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-4 rounded-xl border border-[#B99246] text-[#7B4A36] text-xs font-semibold flex items-center justify-center gap-2"
            >
              <IconBrandInstagram size={15} /> {INSTAGRAM.matchya.handle}
            </a>
          </div>
        </div>
      </Drawer>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-br from-[#F8F5EF] via-[#F4EFE4] to-[#E6EDE4]/60 border-b border-[#E5DEC9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#6E8A6E]">
              @matchyataste × @flourish.bynad • Edisi Lebaran
            </p>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#3A2A20] leading-[1.08]">
              Aroma &amp; Minuman Segar dalam{" "}
              <span className="italic text-[#38523E]">Satu Bingkisan Raya</span>
            </h1>

            <p className="text-base text-[#595149] leading-relaxed max-w-lg">
              Perpaduan <em>soy wax scented candle</em> dan minuman segar Kopi Susu, Matcha, serta
              Milktea. Mulai <strong>Rp 65.000</strong>.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#parcel-lebaran"
                className="px-6 py-3 rounded-full bg-[#38523E] hover:bg-[#2C4231] text-white text-sm font-semibold inline-flex items-center gap-2 transition"
              >
                Lihat Katalog <IconArrowRight size={16} />
              </a>
              <a
                href="#custom-parcel"
                className="px-6 py-3 rounded-full bg-white hover:bg-[#EFEAE0] text-[#3A2A20] border border-[#D4CBB9] text-sm font-semibold transition"
              >
                Racik Custom
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-3.5">
            <div className="space-y-3.5">
              <div className="rounded-2xl overflow-hidden border border-[#DFD7C8] bg-white shadow-sm">
                <img
                  src="/parcel/varian-3-raya-signature-250k.jpg"
                  alt="Raya Signature Box"
                  className="w-full aspect-square object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-[#DFD7C8] bg-white shadow-sm">
                <img
                  src="/parcel/varian-0-teduh-1minuman-1lilin.jpg"
                  alt="Paket Teduh Duo 1+1"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
            <div className="space-y-3.5 pt-6">
              <div className="rounded-2xl overflow-hidden border border-[#DFD7C8] bg-white shadow-sm">
                <img
                  src="/parcel/varian-tas-rotan-signature.jpg"
                  alt="Edisi Tas Rotan"
                  className="w-full aspect-square object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-[#DFD7C8] bg-white shadow-sm">
                <img
                  src="/parcel/parcel-lilin-3pcs-trio.jpg"
                  alt="Serene Trio Khusus Lilin"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KATALOG PARCEL LEBARAN */}
      <ParcelCatalogSection />

      {/* CUSTOM PARCEL BUILDER */}
      <CustomParcelBuilder />

      {/* PENGIRIMAN */}
      <section id="pengiriman" className="scroll-mt-20 py-16 sm:py-20 px-4 sm:px-6 bg-[#38523E] text-[#F8F5EF]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#C7D8C3] mb-2">
              Aturan Pengiriman
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-white mb-2">
              Segar di Tujuan, Aman di Perjalanan
            </h2>
            <p className="text-sm text-[#DCE5D9]">
              Minuman segar dikirim khusus Instan &amp; Same-Day. Paket khusus lilin siap kirim ke
              seluruh Indonesia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SHIPPING_CARDS.map((card) => (
              <div
                key={card.title}
                className="bg-[#FAF8F4] text-[#2D2926] rounded-2xl overflow-hidden shadow-md flex flex-col"
              >
                <div className="aspect-[4/3] bg-white overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <span className="inline-block bg-[#E6EDE4] text-[#38523E] text-[11px] font-semibold px-3 py-1 rounded-full mb-2.5">
                    {card.badge}
                  </span>
                  <h3 className="font-editorial text-2xl font-semibold text-[#3A2A20] mb-1.5">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#544D46] leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KOLEKSI REGULER FLOURISH BY NAD */}
      <section id="collection" className="scroll-mt-20 py-16 sm:py-20 px-4 sm:px-6 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#6E8A6E]">
              Shop by Collection
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#3A2A20] mt-1">
              Koleksi Reguler Flourish by Nad
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {SIGNATURE_COLLECTIONS.map((col) => (
              <div
                key={col.name}
                className="group relative rounded-2xl overflow-hidden border border-[#E5DEC9] bg-white"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={col.image}
                    alt={col.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#241B15]/80 via-[#241B15]/30 to-transparent text-white">
                  <h3 className="font-editorial text-xl font-semibold">{col.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MENU MINUMAN MATCHYA */}
      <section id="matchya-menu" className="scroll-mt-20 py-16 sm:py-20 px-4 sm:px-6 bg-white border-t border-[#E6DFD3]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#6E8A6E]">
              Matchya • {INSTAGRAM.matchya.handle}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#3A2A20] mt-1 mb-2">
              Menu Minuman Matchya
            </h2>
            <p className="text-sm text-[#5E564E]">
              <em>Find your perfect match in our brew</em> — racikan segar harian dari Matchya.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {MATCHYA_MENU.map((drink) => (
              <article
                key={drink.name}
                className="group bg-[#FAF8F4] rounded-2xl border border-[#E5DEC9] overflow-hidden hover:shadow-md transition flex flex-col"
              >
                <div className="relative aspect-square bg-[#E6EDE4] overflow-hidden">
                  <img
                    src={drink.image}
                    alt={drink.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  {drink.favorite && (
                    <span className="absolute top-3 left-3 bg-white/92 backdrop-blur-xs text-[#38523E] text-[11px] font-semibold px-2.5 py-0.5 rounded-full shadow-xs">
                      Favorit
                    </span>
                  )}
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#6E8A6E]">
                    {drink.category}
                  </span>
                  <h3 className="font-editorial text-lg font-semibold text-[#3A2A20] leading-snug mt-0.5">
                    {drink.name}
                  </h3>
                  <div className="mt-auto pt-2 text-sm font-bold text-[#38523E]">
                    {formatIDR(drink.price)}
                  </div>
                </div>
              </article>
            ))}

            {/* Symmetrical 8th Brand Card */}
            <div className="bg-[#38523E] text-[#F8F5EF] rounded-2xl p-5 flex flex-col justify-between">
              <div className="space-y-2">
                <p className="text-[11px] font-semibold tracking-widest uppercase text-[#C7D8C3]">
                  {INSTAGRAM.matchya.handle}
                </p>
                <h3 className="font-editorial text-2xl font-semibold leading-snug text-white">
                  Pesan Cup atau Botol Parcel
                </h3>
                <p className="text-xs text-[#DCE5D9] leading-relaxed">
                  Tersedia cup harian serta botol 500 ml &amp; 1 Liter khusus Instan &amp; Same-Day.
                </p>
              </div>
              <a
                href={INSTAGRAM.matchya.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-[#2C3F30] text-xs font-bold hover:bg-[#E6EDE4] transition"
              >
                <IconBrandInstagram size={15} /> DM {INSTAGRAM.matchya.handle}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SHOP BY FRAGRANCE — dipertahankan sesuai versi web sebelumnya */}
      <section id="fragrance" className="scroll-mt-20 py-16 px-4 sm:px-6 bg-[#F8F5EF] border-y border-[#E6DFD3]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#6E8A6E]">
              Shop by Fragrance
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#3A2A20] mt-1">
              Karakter Wangi Favorit
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {FRAGRANCE_NOTES.map((frag) => (
              <div key={frag.name} className="flex flex-col items-center text-center group">
                <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden mb-4 border-4 border-[#E5DEC9] bg-white group-hover:border-[#38523E] transition">
                  <img
                    src={frag.image}
                    alt={frag.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <h3 className="font-editorial text-lg font-semibold text-[#3A2A20]">
                  {frag.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUALITY & CANDLE CARE */}
      <section id="specifications" className="scroll-mt-20">
        <div className="relative py-20 px-4 sm:px-6 bg-[#241B15]">
          <img
            src="/room.png"
            alt="Flourish by Nad"
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
          <div className="relative z-10 max-w-2xl mx-auto text-center text-white space-y-3">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#E6EDE4]">
              Tentang Kami
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold">
              Cozy Scents, Crafted with Care
            </h2>
            <p className="text-sm sm:text-base text-white/90">
              Hand-poured dalam batch kecil dengan 100% soy wax bebas parafin dan fragrance oil pilihan.
            </p>
          </div>
        </div>

        <div className="py-14 px-4 sm:px-6 bg-[#F8F5EF]">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: IconLeaf, title: "100% Soy Wax", desc: "Bebas parafin, pembakaran bersih." },
                { icon: IconFlask, title: "Paraben Free", desc: "Aman untuk kamar & ruang keluarga." },
                { icon: IconBottle, title: "Fine Fragrance", desc: "Aroma hangat yang tidak menyengat." },
                { icon: IconCandle, title: "Cotton Wick", desc: "Api stabil dan minim jelaga." },
              ].map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="bg-white rounded-2xl border border-[#E5DEC9] p-5 text-center flex flex-col items-center"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#E6EDE4] text-[#38523E] flex items-center justify-center mb-3">
                      <Icon size={20} stroke={1.6} />
                    </div>
                    <h3 className="font-editorial text-lg font-semibold text-[#3A2A20]">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-[#6B645C] mt-1">{feat.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="bg-white rounded-2xl border border-[#DFD7C8] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="w-11 h-11 rounded-xl bg-[#FDF3E7] text-[#8E5611] flex items-center justify-center shrink-0">
                <IconFlame size={22} />
              </div>
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#544D46]">
                <div>
                  <strong className="text-[#38523E] block">1. Potong Sumbu 5 mm</strong>
                  Api lebih tenang dan bebas asap.
                </div>
                <div>
                  <strong className="text-[#38523E] block">2. Pakai Tatakan</strong>
                  Wajib untuk lilin cetakan.
                </div>
                <div>
                  <strong className="text-[#38523E] block">3. Simpan Sejuk</strong>
                  Jauhkan dari sinar matahari &amp; panas.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INSTAGRAM GALLERY */}
      <section className="py-14 px-4 sm:px-6 bg-white border-t border-[#E6DFD3]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-7">
            <h2 className="font-editorial text-3xl font-semibold text-[#3A2A20]">
              We Love a Cozy Moment
            </h2>
            <p className="text-xs text-[#5E564E] mt-1.5">
              <a
                href={INSTAGRAM.flourish.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#38523E] hover:underline"
              >
                {INSTAGRAM.flourish.handle}
              </a>{" "}
              •{" "}
              <a
                href={INSTAGRAM.matchya.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#7B4A36] hover:underline"
              >
                {INSTAGRAM.matchya.handle}
              </a>
            </p>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2.5">
            {[
              "/parcel/varian-0-teduh-1minuman-1lilin.jpg",
              "/parcel/varian-tas-rotan-signature.jpg",
              "/matcha-cloud.jpeg",
              "/grab-bouquet-white.jpeg",
              "/parcel/parcel-lilin-2pcs-duo.jpg",
              "/bloom-box.jpeg",
            ].map((img, i) => (
              <a
                key={i}
                href={INSTAGRAM.flourish.url}
                target="_blank"
                rel="noopener noreferrer"
                className="aspect-square overflow-hidden rounded-xl border border-[#E5DEC9] group"
              >
                <img
                  src={img}
                  alt={`Galeri ${i + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#2C3F30] text-[#E6EDE4] py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/15">
          <div className="flex items-center gap-3">
            <img
              src="/flourish-logo.jpeg"
              alt="Flourish by Nad"
              className="w-10 h-10 rounded-full object-cover border border-white/30"
            />
            <div>
              <div className="font-editorial text-xl font-bold text-white">Flourish by Nad</div>
              <div className="text-xs text-[#C6D5C3]">
                Scented Candle with Style • Kolaborasi Lebaran bersama Matchya
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={INSTAGRAM.flourish.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-white text-[#2C3F30] text-xs font-bold inline-flex items-center gap-1.5 hover:bg-[#E6EDE4] transition"
            >
              <IconBrandInstagram size={15} /> {INSTAGRAM.flourish.handle}
            </a>
            <a
              href={INSTAGRAM.matchya.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full border border-white/40 text-white text-xs font-bold inline-flex items-center gap-1.5 hover:bg-white/10 transition"
            >
              <IconBrandInstagram size={15} /> {INSTAGRAM.matchya.handle}
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#B6C7B3]">
          <div>© 2027 Flourish by Nad × Matchya</div>
          <div>Hand-Poured in Indonesia</div>
        </div>
      </footer>
    </div>
  );
}
