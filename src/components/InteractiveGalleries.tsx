"use client";

import { useState } from "react";
import { Modal } from "@mantine/core";
import {
  IconBrandInstagram,
  IconBrandWhatsapp,
  IconArrowRight,
  IconBolt,
  IconTruck,
} from "@tabler/icons-react";
import {
  MATCHYA_FLAVORS,
  SIGNATURE_COLLECTIONS,
  MatchyaFlavorItem,
  SignatureCollectionItem,
  INSTAGRAM,
  STORE_INFO,
  buildWhatsAppUrl,
} from "@/data/catalog";

export function MatchyaFlavorsSection() {
  const [selectedDrink, setSelectedDrink] = useState<MatchyaFlavorItem | null>(null);
  const [bottleSize, setBottleSize] = useState<"500 ml" | "1 Liter">("1 Liter");

  const openDrink = (drink: MatchyaFlavorItem) => {
    setSelectedDrink(drink);
    setBottleSize("1 Liter");
  };

  const drinkMessage = selectedDrink
    ? [
        "Halo Matchya × Flourish, saya mau pesan minuman Matchya:",
        `• Rasa: ${selectedDrink.name}`,
        `• Ukuran: Botol ${bottleSize}`,
        "• Pengiriman: Instan / Same-Day",
        "• Jumlah: 1 botol",
        "• Nama & Alamat: ",
      ].join("\n")
    : "";

  return (
    <section
      id="matchya-menu"
      className="scroll-mt-20 py-16 sm:py-20 px-4 sm:px-6 bg-white border-t border-[#E6DFD3]"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-10">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#48634B]">
            Matchya • {INSTAGRAM.matchya.handle}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#3A2A20] mt-1 mb-2">
            Varian Rasa Minuman Matchya
          </h2>
          <p className="text-sm text-[#575049]">
            <em>Find your perfect match in our brew</em> — pilihan rasa segar botol 500 ml &amp; 1
            Liter untuk isi parcel maupun pesan satuan.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {MATCHYA_FLAVORS.map((drink) => (
            <article
              key={drink.name}
              onClick={() => openDrink(drink)}
              className="group bg-[#FAF8F4] rounded-2xl border border-[#E5DEC9] overflow-hidden hover:shadow-md transition flex flex-col cursor-pointer"
            >
              <div className="aspect-[3/4] bg-[#F5F0E6] overflow-hidden">
                <img
                  src={drink.image}
                  alt={`${drink.name} Botol 1 Liter Matchya`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#48634B]">
                  {drink.category} • 500 ml / 1 L
                </span>
                <h3 className="font-editorial text-2xl font-semibold text-[#3A2A20] leading-snug mt-1">
                  {drink.name}
                </h3>
                <p className="text-xs text-[#575049] leading-relaxed mt-2">
                  {drink.tastingNote}
                </p>
                <div className="mt-auto pt-3 flex items-center justify-between text-xs border-t border-[#ECE6DA] mt-4">
                  <span className="text-[#8A500B] font-medium inline-flex items-center gap-1">
                    <IconBolt size={13} /> Instan &amp; Same-Day
                  </span>
                  <span className="text-[#38523E] font-semibold inline-flex items-center gap-0.5 group-hover:translate-x-0.5 transition">
                    Pesan <IconArrowRight size={13} />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Drink Quick Order Modal */}
      <Modal
        opened={!!selectedDrink}
        onClose={() => setSelectedDrink(null)}
        size="md"
        radius="lg"
        centered
        padding="lg"
        withCloseButton
        title={null}
        styles={{ close: { outline: "none", boxShadow: "none" } }}
      >
        {selectedDrink && (
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
            <div className="sm:col-span-5 rounded-xl overflow-hidden bg-[#F5F0E6] border border-[#E5DEC9]">
              <img
                src={selectedDrink.image}
                alt={selectedDrink.name}
                className="w-full aspect-[3/4] object-cover"
              />
            </div>
            <div className="sm:col-span-7 space-y-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#48634B]">
                  {selectedDrink.category} • Matchya
                </span>
                <h3 className="font-editorial text-2xl font-semibold text-[#3A2A20] mt-0.5">
                  {selectedDrink.name}
                </h3>
                <p className="text-xs text-[#575049] leading-relaxed mt-1.5">
                  {selectedDrink.tastingNote}
                </p>
              </div>

              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#575049] mb-1.5">
                  Pilih Ukuran Botol
                </div>
                <div className="flex gap-2">
                  {(["500 ml", "1 Liter"] as const).map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setBottleSize(sz)}
                      className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                        bottleSize === sz
                          ? "bg-[#38523E] text-white border-[#38523E]"
                          : "bg-white text-[#3A2A20] border-[#DFD7C8]"
                      }`}
                    >
                      Botol {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-xs text-[#575049] bg-[#F8F5EF] rounded-xl p-3 space-y-0.5">
                <div className="font-semibold text-[#8A500B]">Khusus Instan &amp; Same-Day</div>
                <div>Asal: {STORE_INFO.origin}</div>
                <div>
                  Instan {STORE_INFO.instantHours} • Same-Day {STORE_INFO.samedayHours}
                </div>
              </div>

              <div className="space-y-2">
                <a
                  href={buildWhatsAppUrl(drinkMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#255C3B] hover:bg-[#1D4A2F] text-white text-sm font-semibold flex items-center justify-center gap-2 transition"
                >
                  <IconBrandWhatsapp size={17} /> Pesan via WhatsApp
                </a>
                <a
                  href={INSTAGRAM.matchya.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-4 rounded-xl border border-[#DFD7C8] text-[#7B4A36] hover:bg-[#FAF8F4] text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                >
                  <IconBrandInstagram size={15} /> DM {INSTAGRAM.matchya.handle}
                </a>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}

export function RegularCollectionsSection() {
  const [selectedCol, setSelectedCol] = useState<SignatureCollectionItem | null>(null);

  const colMessage = selectedCol
    ? [
        "Halo Flourish by Nad, saya tertarik dengan produk reguler berikut:",
        `• Produk: ${selectedCol.name}`,
        "• Kebutuhan (warna / aroma / jumlah): ",
        "• Kota Tujuan: ",
      ].join("\n")
    : "";

  return (
    <section id="collection" className="scroll-mt-20 py-16 sm:py-20 px-4 sm:px-6 bg-[#F8F5EF]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-10">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#48634B]">
            Flourish by Nad • {INSTAGRAM.flourish.handle}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#3A2A20] mt-1 mb-2">
            Koleksi Reguler Flourish by Nad
          </h2>
          <p className="text-sm text-[#575049]">
            Rangkaian scented candle buatan tangan untuk kado spesial maupun dekorasi ruang harian.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SIGNATURE_COLLECTIONS.map((col) => (
            <article
              key={col.name}
              onClick={() => setSelectedCol(col)}
              className="group bg-white rounded-2xl border border-[#E5DEC9] overflow-hidden hover:shadow-md transition flex flex-col cursor-pointer"
            >
              <div className="aspect-[4/5] bg-[#F5F0E6] overflow-hidden">
                <img
                  src={col.image}
                  alt={col.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-4 sm:p-5 flex-1 flex flex-col">
                <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#3A2A20] leading-snug">
                  {col.name}
                </h3>
                <p className="text-xs text-[#575049] mt-1 leading-relaxed">{col.subtitle}</p>
                <div className="mt-auto pt-3 flex items-center justify-between text-xs border-t border-[#F0EAE0] mt-3">
                  <span className="text-[#255936] font-medium inline-flex items-center gap-1">
                    <IconTruck size={13} /> Bisa Ekspedisi
                  </span>
                  <span className="text-[#38523E] font-semibold inline-flex items-center gap-0.5 group-hover:translate-x-0.5 transition">
                    Tanya <IconArrowRight size={13} />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Regular Collection Quick Inquiry Modal */}
      <Modal
        opened={!!selectedCol}
        onClose={() => setSelectedCol(null)}
        size="md"
        radius="lg"
        centered
        padding="lg"
        withCloseButton
        title={null}
        styles={{ close: { outline: "none", boxShadow: "none" } }}
      >
        {selectedCol && (
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
            <div className="sm:col-span-5 rounded-xl overflow-hidden bg-[#F5F0E6] border border-[#E5DEC9]">
              <img
                src={selectedCol.image}
                alt={selectedCol.name}
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
            <div className="sm:col-span-7 space-y-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#48634B]">
                  Koleksi Reguler • Flourish by Nad
                </span>
                <h3 className="font-editorial text-2xl font-semibold text-[#3A2A20] mt-0.5">
                  {selectedCol.name}
                </h3>
                <p className="text-xs text-[#575049] leading-relaxed mt-1.5">
                  {selectedCol.subtitle}. Dibuat <em>hand-poured</em> dengan 100% soy wax, bisa
                  custom warna &amp; pilihan aroma.
                </p>
              </div>

              <div className="text-xs text-[#575049] bg-[#F8F5EF] rounded-xl p-3 space-y-0.5">
                <div className="font-semibold text-[#255936]">
                  Siap Instan, Same-Day &amp; Ekspedisi Nasional
                </div>
                <div>Dikirim dari {STORE_INFO.origin}</div>
              </div>

              <div className="space-y-2">
                <a
                  href={buildWhatsAppUrl(colMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#255C3B] hover:bg-[#1D4A2F] text-white text-sm font-semibold flex items-center justify-center gap-2 transition"
                >
                  <IconBrandWhatsapp size={17} /> Tanya / Pesan via WhatsApp
                </a>
                <a
                  href={INSTAGRAM.flourish.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-4 rounded-xl border border-[#DFD7C8] text-[#38523E] hover:bg-[#FAF8F4] text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                >
                  <IconBrandInstagram size={15} /> DM {INSTAGRAM.flourish.handle}
                </a>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
