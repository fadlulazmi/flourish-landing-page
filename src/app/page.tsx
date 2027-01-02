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
  IconShieldCheck,
  IconSparkles,
  IconFlame,
  IconArrowRight,
  IconCheck,
} from "@tabler/icons-react";
import ParcelCatalogSection from "@/components/ParcelCatalogSection";
import CustomParcelBuilder from "@/components/CustomParcelBuilder";
import {
  INSTAGRAM,
  SHIPPING_SAFETY_CARDS,
  SIGNATURE_COLLECTIONS,
  FRAGRANCE_NOTES,
} from "@/data/catalog";

const NAV_LINKS = [
  { label: "Parcel Lebaran", href: "#parcel-lebaran", highlight: true },
  { label: "Custom Parcel", href: "#custom-parcel" },
  { label: "Aman Ekspedisi", href: "#pengiriman" },
  { label: "Koleksi Lilin", href: "#collection" },
  { label: "Aroma", href: "#fragrance" },
  { label: "Tentang & Care", href: "#specifications" },
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="bg-[#F8F5EF] min-h-screen text-[#2D2926] w-full">
      {/* Announcement Bar */}
      <div className="bg-[#38523E] text-[#F8F5EF] text-center py-2 px-4 text-xs tracking-wide">
        <span>
          Pre-Order <strong>Parcel Lebaran Matchya × Flourish</strong> Dibuka • Paket mulai{" "}
          <strong>Rp 65.000</strong> • Siap Instan &amp; Ekspedisi Nasional
        </span>
      </div>

      {/* Sticky Boutique Header */}
      <header className="sticky top-0 z-50 bg-[#F8F5EF]/95 backdrop-blur-md border-b border-[#E5DEC9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          {/* Brand Lockup */}
          <a href="#" className="flex items-center gap-3 group">
            <img
              src="/flourish-logo.jpeg"
              alt="Flourish by Nad Logo"
              className="w-10 h-10 rounded-full object-cover border border-[#DFD7C8] shadow-sm"
            />
            <div>
              <div className="font-editorial text-xl font-bold tracking-wider text-[#38523E] leading-none">
                FLOURISH BY NAD
              </div>
              <div className="text-[11px] tracking-widest text-[#7B4A36] uppercase mt-0.5">
                Scented Candle with Style
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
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

          {/* CTA & Mobile Menu Button */}
          <div className="flex items-center gap-2.5">
            <a
              href={INSTAGRAM.flourish.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#38523E] hover:bg-[#2C4231] text-white text-xs font-semibold transition"
            >
              <IconBrandInstagram size={15} /> {INSTAGRAM.flourish.handle}
            </a>
            <button
              aria-label="Buka menu navigasi"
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
        <div className="flex flex-col gap-3 pt-2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-3 rounded-xl text-sm font-semibold text-[#3A2A20] hover:bg-[#E6EDE4] hover:text-[#38523E]"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-4 border-t border-[#E5DEC9] flex flex-col gap-2">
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

      {/* HERO SECTION — Flagship Parcel Lebaran Matchya × Flourish */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F8F5EF] via-[#F4EFE4] to-[#E6EDE4]/70 border-b border-[#E5DEC9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#DFD7C8] text-[11px] sm:text-xs font-semibold text-[#38523E] shadow-xs max-w-full">
              <IconSparkles size={14} className="text-[#B99246] shrink-0" />
              <span>Kolaborasi Spesial Idul Fitri • @matchyataste × @flourish.bynad</span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#3A2A20] leading-[1.08]">
              Kehangatan Aroma &amp; Seduhan Kopi dalam{" "}
              <span className="italic text-[#38523E]">Satu Bingkisan Raya</span>
            </h1>

            <p className="text-base text-[#595149] leading-relaxed max-w-xl">
              Hampers Lebaran kurasi <strong>Flourish by Nad</strong> bersama{" "}
              <strong>Matchya</strong> — memadukan <em>hand-poured soy wax scented candle</em>{" "}
              dengan kopi susu racikan spesial dalam box butik &amp; tas rotan reusable. Tersedia
              paket <strong>Mix (mulai Rp 85rb)</strong>,{" "}
              <strong>Khusus Lilin 100% anti-basi (mulai Rp 65rb)</strong>, serta{" "}
              <strong>Custom Parcel</strong>.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#parcel-lebaran"
                className="px-6 py-3.5 rounded-full bg-[#38523E] hover:bg-[#2C4231] text-white text-sm font-semibold shadow-sm inline-flex items-center gap-2 transition"
              >
                Lihat Katalog Parcel <IconArrowRight size={16} />
              </a>
              <a
                href="#custom-parcel"
                className="px-6 py-3.5 rounded-full bg-white hover:bg-[#EFEAE0] text-[#3A2A20] border border-[#D4CBB9] text-sm font-semibold transition"
              >
                Racik Custom Parcel
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 text-xs text-[#4F4740]">
              {[
                "100% Soy Wax",
                "Siap Ekspedisi",
                "DIY Anti-Basi",
                "Opsi Tas Rotan",
              ].map((perk) => (
                <div key={perk} className="flex items-center gap-1.5 font-medium">
                  <IconCheck size={14} className="text-[#38523E] shrink-0" />
                  <span>{perk}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual Collage */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden border border-[#DFD7C8] bg-white shadow-md">
                <img
                  src="/parcel/varian-3-raya-signature-250k.jpg"
                  alt="Raya Signature Box Matchya x Flourish"
                  className="w-full aspect-square object-cover"
                />
                <div className="p-2.5 text-center text-xs font-semibold text-[#3A2A20]">
                  Raya Signature Box • Rp 250rb
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden border border-[#DFD7C8] bg-white shadow-md">
                <img
                  src="/parcel/varian-0-teduh-1minuman-1lilin.jpg"
                  alt="Paket Teduh Duo 1 Minuman + 1 Candle"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="p-2.5 text-center text-xs font-semibold text-[#3A2A20]">
                  Baru: Teduh Duo (1+1) • Mulai Rp 85rb
                </div>
              </div>
            </div>
            <div className="space-y-4 pt-6">
              <div className="rounded-2xl overflow-hidden border border-[#DFD7C8] bg-white shadow-md">
                <img
                  src="/parcel/varian-tas-rotan-signature.jpg"
                  alt="Edisi Tas Rotan Berornamen Matchya x Flourish"
                  className="w-full aspect-square object-cover"
                />
                <div className="p-2.5 text-center text-xs font-semibold text-[#3A2A20]">
                  Edisi Tas Rotan • Rp 275rb
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden border border-[#DFD7C8] bg-white shadow-md">
                <img
                  src="/parcel/parcel-lilin-3pcs-trio.jpg"
                  alt="Paket Khusus Lilin Serene Trio"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="p-2.5 text-center text-xs font-semibold text-[#3A2A20]">
                  Khusus Lilin Anti-Basi • Mulai Rp 65rb
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: KATALOG PARCEL LEBARAN */}
      <ParcelCatalogSection />

      {/* SECTION 2: INTERACTIVE CUSTOM PARCEL BUILDER */}
      <CustomParcelBuilder />

      {/* SECTION 3: JAMINAN PENGIRIMAN AMAN EKSPEDISI */}
      <section id="pengiriman" className="py-20 px-4 sm:px-6 bg-[#38523E] text-[#F8F5EF]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 text-[#E6EDE4] text-xs font-semibold tracking-widest uppercase mb-3">
              <IconShieldCheck size={15} /> Standar Pengemasan Ekspedisi
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-white mb-3">
              Aman Dikirim ke Seluruh Indonesia
            </h2>
            <p className="text-sm sm:text-base text-[#DCE5D9] leading-relaxed">
              Kopi susu segar tidak aman di perjalanan reguler berhari-hari—karena itu kami
              merancang sistem kemasan khusus agar minuman tetap nikmat tanpa basi dan lilin tiba
              utuh tanpa pecah atau gompel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {SHIPPING_SAFETY_CARDS.map((card) => (
              <div
                key={card.title}
                className="bg-[#FAF8F4] text-[#2D2926] rounded-2xl overflow-hidden border border-white/15 shadow-lg flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-white overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-[#38523E] text-white text-[11px] font-semibold px-3 py-1 rounded-full">
                    {card.badge}
                  </span>
                </div>
                <div className="p-5 flex-1">
                  <h3 className="font-editorial text-2xl font-semibold text-[#3A2A20] mb-2 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#544D46] leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: KOLEKSI REGULER FLOURISH BY NAD */}
      <section id="collection" className="py-20 px-4 sm:px-6 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-widest uppercase text-[#6E8A6E]">
              Signature Collection
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#3A2A20] mt-1 mb-2">
              Koleksi Reguler Flourish by Nad
            </h2>
            <p className="text-sm text-[#5E564E]">
              Selain edisi Lebaran, tersedia rangkaian lilin aromaterapi bergaya artistik untuk kado
              ulang tahun, wisuda, pernikahan, maupun pengharum ruang harian.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SIGNATURE_COLLECTIONS.map((col) => (
              <div
                key={col.name}
                className="group relative rounded-2xl overflow-hidden border border-[#E5DEC9] bg-white shadow-sm hover:shadow-lg transition"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={col.image}
                    alt={col.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#241B15]/85 via-[#241B15]/45 to-transparent text-white">
                  <h3 className="font-editorial text-2xl font-semibold">{col.name}</h3>
                  <p className="text-xs text-white/85 mt-1 leading-relaxed">{col.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: SHOP BY FRAGRANCE */}
      <section id="fragrance" className="py-16 px-4 sm:px-6 bg-white border-y border-[#E6DFD3]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold tracking-widest uppercase text-[#6E8A6E]">
              Pilihan Aroma
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#3A2A20] mt-1">
              Karakter Wangi Favorit
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {FRAGRANCE_NOTES.map((frag) => (
              <div key={frag.name} className="flex flex-col items-center text-center group">
                <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden mb-4 border-4 border-[#E6EDE4] shadow-sm group-hover:border-[#38523E] transition">
                  <img
                    src={frag.image}
                    alt={frag.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <h3 className="font-editorial text-xl font-semibold text-[#3A2A20]">
                  {frag.name}
                </h3>
                <p className="text-xs text-[#6B645C] mt-1">{frag.notes}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: ABOUT, SPECIFICATIONS & CANDLE CARE */}
      <section id="specifications" className="relative overflow-hidden">
        {/* Story Banner */}
        <div className="relative py-24 px-4 sm:px-6 bg-[#241B15]">
          <img
            src="/room.png"
            alt="Ruangan hangat dengan lilin Flourish by Nad"
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
          <div className="relative z-10 max-w-3xl mx-auto text-center text-white space-y-5">
            <span className="text-xs font-semibold tracking-widest uppercase text-[#E6EDE4]">
              Tentang Flourish by Nad
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold leading-tight">
              Cozy Scents, Crafted with Care
            </h2>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              Setiap lilin <strong>Flourish by Nad</strong> dituang secara <em>hand-poured</em>{" "}
              dalam batch kecil menggunakan 100% <em>natural soy wax</em> bebas parafin dan{" "}
              <em>fragrance oil</em> pilihan—dirancang untuk menghadirkan ketenangan dan estetika
              hangat di ruang keluarga maupun sebagai bingkisan penuh makna bagi orang tersayang.
            </p>
          </div>
        </div>

        {/* 4 Quality Pillars + Candle Care */}
        <div className="py-16 px-4 sm:px-6 bg-[#F8F5EF]">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-14">
              {[
                {
                  icon: IconLeaf,
                  title: "100% Natural Soy Wax",
                  desc: "Menggunakan lilin kedelai bebas parafin untuk pembakaran yang lebih bersih dan lembut.",
                },
                {
                  icon: IconFlask,
                  title: "Paraben & Phthalate Free",
                  desc: "Bebas bahan kimia keras sehingga nyaman dinyalakan di kamar maupun ruang keluarga.",
                },
                {
                  icon: IconBottle,
                  title: "Premium Fragrance Oils",
                  desc: "Aroma seimbang yang menyebar hangat tanpa terasa menyengat atau membuat pusing.",
                },
                {
                  icon: IconCandle,
                  title: "100% Cotton Wicks",
                  desc: "Sumbu katun murni agar nyala api stabil, minim jelaga, dan lelehan lilin merata.",
                },
              ].map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="bg-white rounded-2xl border border-[#E5DEC9] p-6 text-center flex flex-col items-center"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#E6EDE4] text-[#38523E] flex items-center justify-center mb-4">
                      <Icon size={24} stroke={1.6} />
                    </div>
                    <h3 className="font-editorial text-xl font-semibold text-[#3A2A20] mb-2">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-[#5E564E] leading-relaxed">{feat.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Candle Care Card */}
            <div className="bg-white rounded-2xl border border-[#DFD7C8] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="w-14 h-14 rounded-2xl bg-[#FDF3E7] text-[#8E5611] flex items-center justify-center shrink-0">
                <IconFlame size={28} />
              </div>
              <div className="flex-1">
                <h3 className="font-editorial text-2xl font-semibold text-[#3A2A20] mb-2">
                  Panduan Perawatan Lilin (Candle Care Tips)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#544D46]">
                  <div>
                    <strong className="text-[#38523E]">1. Potong Sumbu 5 mm</strong> — pangkas ujung
                    sumbu sebelum dinyalakan agar api tenang dan bebas asap hitam.
                  </div>
                  <div>
                    <strong className="text-[#38523E]">2. Wajib Pakai Tatakan</strong> — khusus
                    lilin cetakan (Tabung, Bulan Sabit, Pintu Masjid), letakkan di atas piring/coaster
                    tahan panas.
                  </div>
                  <div>
                    <strong className="text-[#38523E]">3. Simpan di Tempat Sejuk</strong> — jauhkan
                    dari sinar matahari langsung dan suhu &gt;45°C agar bentuk lilin tetap sempurna.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: INSTAGRAM GALLERY */}
      <section className="py-16 px-4 sm:px-6 bg-white border-t border-[#E6DFD3]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#3A2A20]">
              We Love a Cozy Moment
            </h2>
            <p className="text-sm text-[#5E564E] mt-2">
              Ikuti &amp; tag momen hangat Anda di{" "}
              <a
                href={INSTAGRAM.flourish.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#38523E] hover:underline"
              >
                {INSTAGRAM.flourish.handle}
              </a>{" "}
              &amp;{" "}
              <a
                href={INSTAGRAM.matchya.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#7B4A36] hover:underline"
              >
                {INSTAGRAM.matchya.handle}
              </a>
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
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
                  alt={`Galeri Flourish by Nad ${i + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CLEAN BOUTIQUE FOOTER */}
      <footer className="bg-[#2C3F30] text-[#E6EDE4] pt-14 pb-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/flourish-logo.jpeg"
                alt="Flourish by Nad"
                className="w-11 h-11 rounded-full object-cover border border-white/30"
              />
              <div>
                <div className="font-editorial text-2xl font-bold text-white">
                  Flourish by Nad
                </div>
                <div className="text-xs text-[#C6D5C3]">
                  Scented Candle with Style • Kolaborasi Lebaran bersama Matchya
                </div>
              </div>
            </div>
            <p className="text-xs text-[#C6D5C3] leading-relaxed max-w-md pt-1">
              Lilin aromaterapi soy wax buatan tangan dan hampers Lebaran Matchya × Flourish.
              Tersedia pemesanan satuan, paket preset, custom parcel, dan corporate gift.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <div className="font-editorial text-lg font-semibold text-white mb-2">Navigasi</div>
            <ul className="space-y-1.5 text-xs text-[#DCE5D9]">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-white hover:underline">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <div className="font-editorial text-lg font-semibold text-white">
              Pemesanan &amp; Media Sosial
            </div>
            <p className="text-xs text-[#DCE5D9] leading-relaxed">
              Untuk Pre-Order Parcel Lebaran, pemesanan corporate, atau konsultasi custom hampers,
              hubungi kami melalui DM Instagram resmi:
            </p>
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
        </div>

        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#B6C7B3]">
          <div>© 2027 Flourish by Nad × Matchya. All rights reserved.</div>
          <div>Scented Candle with Style • Hand-Poured in Indonesia</div>
        </div>
      </footer>
    </div>
  );
}
