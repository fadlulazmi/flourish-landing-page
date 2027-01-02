"use client";

import { useState } from "react";
import { Drawer } from "@mantine/core";
import {
  IconLeaf,
  IconFlask,
  IconBottle,
  IconCandle,
  IconBrandInstagram,
  IconBrandWhatsapp,
  IconMenu2,
  IconFlame,
  IconArrowRight,
  IconMapPin,
  IconClock,
} from "@tabler/icons-react";
import ParcelCatalogSection from "@/components/ParcelCatalogSection";
import CustomParcelBuilder from "@/components/CustomParcelBuilder";
import {
  MatchyaFlavorsSection,
  RegularCollectionsSection,
} from "@/components/InteractiveGalleries";
import {
  INSTAGRAM,
  WHATSAPP,
  STORE_INFO,
  SHIPPING_CARDS,
  FRAGRANCE_NOTES,
  buildWhatsAppUrl,
} from "@/data/catalog";

const NAV_LINKS = [
  { label: "Parcel Lebaran", href: "#parcel-lebaran", highlight: true },
  { label: "Varian Matchya", href: "#matchya-menu" },
  { label: "Custom", href: "#custom-parcel" },
  { label: "Pengiriman", href: "#pengiriman" },
  { label: "Koleksi", href: "#collection" },
  { label: "Care", href: "#specifications" },
];

const GENERAL_WA_URL = buildWhatsAppUrl(
  "Halo Flourish by Nad × Matchya, saya ingin bertanya tentang pemesanan Parcel Lebaran / produk reguler."
);

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="bg-[#F8F5EF] min-h-screen text-[#2D2926] w-full">
      {/* Operational Announcement Bar */}
      <div className="bg-[#38523E] text-[#F8F5EF] text-center py-2 px-4 text-xs tracking-wide">
        <span className="font-medium">
          Kirim dari <strong>{STORE_INFO.origin}</strong> • Instan {STORE_INFO.instantHours} •
          Same-Day {STORE_INFO.samedayHours}
        </span>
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
              <div className="text-xs tracking-wider text-[#7B4A36] uppercase mt-0.5">
                Scented Candle with Style
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-[#3A2A20]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={
                  item.highlight
                    ? "px-3.5 py-1.5 rounded-full bg-[#E6EDE4] text-[#2C4532] font-semibold hover:bg-[#38523E] hover:text-white transition"
                    : "hover:text-[#38523E] transition"
                }
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={GENERAL_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#255C3B] hover:bg-[#1D4A2F] text-white text-xs font-semibold transition"
            >
              <IconBrandWhatsapp size={16} /> Pesan WA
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
              href={GENERAL_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-4 rounded-xl bg-[#255C3B] text-white text-xs font-semibold flex items-center justify-center gap-2"
            >
              <IconBrandWhatsapp size={16} /> Pesan via WhatsApp
            </a>
            <a
              href={INSTAGRAM.flourish.url}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-4 rounded-xl border border-[#38523E] text-[#38523E] text-xs font-semibold flex items-center justify-center gap-2"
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-18 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#48634B]">
              @matchyataste × @flourish.bynad • Edisi Lebaran
            </p>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#3A2A20] leading-[1.08]">
              Aroma &amp; Minuman Segar dalam{" "}
              <span className="italic text-[#38523E]">Satu Bingkisan Raya</span>
            </h1>

            <p className="text-base text-[#575049] leading-relaxed max-w-lg">
              Perpaduan <em>soy wax scented candle</em> dan minuman segar Matcha Latte, Earl Grey
              Milktea, serta Kopi Susu Aren. Mulai <strong>Rp 65.000</strong>.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#parcel-lebaran"
                className="px-6 py-3 rounded-full bg-[#38523E] hover:bg-[#2C4231] text-white text-sm font-semibold inline-flex items-center gap-2 transition"
              >
                Lihat Katalog <IconArrowRight size={16} />
              </a>
              <a
                href={GENERAL_WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-white hover:bg-[#EFEAE0] text-[#255C3B] border border-[#255C3B]/40 text-sm font-semibold inline-flex items-center gap-2 transition"
              >
                <IconBrandWhatsapp size={17} /> Pesan WhatsApp
              </a>
            </div>
          </div>

          {/* Clickable Hero Visuals (compact 2-card on mobile so catalog stays close) */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-3.5">
            <div className="space-y-3.5">
              <a
                href="#parcel-lebaran"
                aria-label="Lihat Raya Signature Box"
                className="block rounded-2xl overflow-hidden border border-[#DFD7C8] bg-white shadow-sm group"
              >
                <img
                  src="/parcel/varian-3-raya-signature-250k.jpg"
                  alt="Raya Signature Box"
                  fetchPriority="high"
                  className="w-full aspect-square object-cover group-hover:scale-105 transition duration-500"
                />
              </a>
              <a
                href="#parcel-lebaran"
                aria-label="Lihat Paket Teduh Duo"
                className="hidden sm:block rounded-2xl overflow-hidden border border-[#DFD7C8] bg-white shadow-sm group"
              >
                <img
                  src="/parcel/varian-0-teduh-1minuman-1lilin.jpg"
                  alt="Paket Teduh Duo 1+1"
                  className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition duration-500"
                />
              </a>
            </div>
            <div className="space-y-3.5 sm:pt-6">
              <a
                href="#parcel-lebaran"
                aria-label="Lihat Edisi Tas Rotan"
                className="block rounded-2xl overflow-hidden border border-[#DFD7C8] bg-white shadow-sm group"
              >
                <img
                  src="/parcel/varian-tas-rotan-signature.jpg"
                  alt="Edisi Tas Rotan"
                  fetchPriority="high"
                  className="w-full aspect-square object-cover group-hover:scale-105 transition duration-500"
                />
              </a>
              <a
                href="#parcel-lebaran"
                aria-label="Lihat Serene Trio Khusus Lilin"
                className="hidden sm:block rounded-2xl overflow-hidden border border-[#DFD7C8] bg-white shadow-sm group"
              >
                <img
                  src="/parcel/parcel-lilin-3pcs-trio.jpg"
                  alt="Serene Trio Khusus Lilin"
                  className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition duration-500"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 1. KATALOG PARCEL LEBARAN */}
      <ParcelCatalogSection />

      {/* 2. VARIAN RASA MINUMAN MATCHYA (dekat dengan parcel & custom!) */}
      <MatchyaFlavorsSection />

      {/* 3. CUSTOM PARCEL BUILDER */}
      <CustomParcelBuilder />

      {/* 4. ATURAN & JAM PENGIRIMAN */}
      <section id="pengiriman" className="scroll-mt-20 py-16 sm:py-20 px-4 sm:px-6 bg-[#38523E] text-[#F8F5EF]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#DCE5D9] mb-2">
              Aturan &amp; Jam Pengiriman
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-white mb-2">
              Segar di Tujuan, Aman di Perjalanan
            </h2>
            <p className="text-sm text-[#E4ECE2]">
              Seluruh pesanan diproduksi &amp; dikirim dari{" "}
              <strong>{STORE_INFO.origin}</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SHIPPING_CARDS.map((card, idx) => (
              <div
                key={card.title}
                className="bg-[#FAF8F4] text-[#2D2926] rounded-2xl overflow-hidden shadow-md flex flex-col"
              >
                <div className="aspect-[4/3] bg-white overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <span className="self-start inline-block bg-[#E6EDE4] text-[#2C4532] text-xs font-semibold px-3 py-1 rounded-full mb-2.5">
                    {card.badge}
                  </span>
                  <h3 className="font-editorial text-2xl font-semibold text-[#3A2A20] mb-1.5">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#544D46] leading-relaxed">{card.desc}</p>

                  <div className="mt-4 pt-3 border-t border-[#E5DEC9] text-xs text-[#48634B] font-medium space-y-1">
                    {idx === 0 ? (
                      <>
                        <div className="flex items-center gap-1.5">
                          <IconClock size={14} className="shrink-0" />
                          <span>
                            Instan: <strong>{STORE_INFO.instantHours}</strong> • Same-Day:{" "}
                            <strong>{STORE_INFO.samedayHours}</strong>
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <IconMapPin size={14} className="shrink-0" />
                          <span>Asal: {STORE_INFO.origin}</span>
                        </div>
                      </>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <IconMapPin size={14} className="shrink-0" />
                        <span>Dikirim dari {STORE_INFO.origin} ke seluruh Indonesia</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. KOLEKSI REGULER FLOURISH BY NAD (Interaktif) */}
      <RegularCollectionsSection />

      {/* 6. SHOP BY FRAGRANCE — dipertahankan sesuai versi web sebelumnya */}
      <section id="fragrance" className="scroll-mt-20 py-16 px-4 sm:px-6 bg-white border-y border-[#E6DFD3]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#48634B]">
              Shop by Fragrance
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#3A2A20] mt-1">
              Karakter Wangi Favorit
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {FRAGRANCE_NOTES.map((frag) => (
              <div key={frag.name} className="flex flex-col items-center text-center">
                <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden mb-4 border-4 border-[#E5DEC9] bg-white">
                  <img
                    src={frag.image}
                    alt={frag.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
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

      {/* 7. QUALITY & CANDLE CARE */}
      <section id="specifications" className="scroll-mt-20">
        <div className="relative py-20 px-4 sm:px-6 bg-[#241B15]">
          <img
            src="/room.jpg"
            alt="Flourish by Nad"
            loading="lazy"
            decoding="async"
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
                    <p className="text-xs text-[#575049] mt-1">{feat.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="bg-white rounded-2xl border border-[#DFD7C8] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="w-11 h-11 rounded-xl bg-[#FDF3E7] text-[#8A500B] flex items-center justify-center shrink-0">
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
            <p className="text-xs text-[#575049] mt-1.5">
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
              "/flourish/beauty-in-a-box.jpg",
              "/flourish/latte-candle.jpg",
              "/flourish/big-bouquet.jpg",
              "/flourish/simple-bouquet.jpg",
              "/flourish/special-bloombox.jpg",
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
                  loading="lazy"
                  decoding="async"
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
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <img
                src="/flourish-logo.jpeg"
                alt="Flourish by Nad"
                className="w-10 h-10 rounded-full object-cover border border-white/30"
              />
              <div>
                <div className="font-editorial text-xl font-bold text-white">Flourish by Nad</div>
                <div className="text-xs text-[#DCE5D9]">
                  Scented Candle with Style • Kolaborasi Lebaran bersama Matchya
                </div>
              </div>
            </div>
            <div className="text-xs text-[#DCE5D9] flex flex-wrap items-center gap-x-3 gap-y-1 pt-1">
              <span className="inline-flex items-center gap-1">
                <IconMapPin size={14} /> {STORE_INFO.origin}
              </span>
              <span>•</span>
              <span>Instan {STORE_INFO.instantHours}</span>
              <span>•</span>
              <span>Same-Day {STORE_INFO.samedayHours}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={GENERAL_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-white text-[#255C3B] text-xs font-bold inline-flex items-center gap-1.5 hover:bg-[#E6EDE4] transition"
            >
              <IconBrandWhatsapp size={16} /> {WHATSAPP.display}
            </a>
            <a
              href={INSTAGRAM.flourish.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full border border-white/40 text-white text-xs font-bold inline-flex items-center gap-1.5 hover:bg-white/10 transition"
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

        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#C6D5C3]">
          <div>© 2027 Flourish by Nad × Matchya</div>
          <div>Hand-Poured in Indonesia</div>
        </div>
      </footer>
    </div>
  );
}
