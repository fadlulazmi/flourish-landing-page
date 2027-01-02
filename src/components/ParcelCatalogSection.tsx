"use client";

import { useState } from "react";
import { Modal } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import {
  IconCheck,
  IconCopy,
  IconBrandInstagram,
  IconPackage,
  IconTruck,
  IconSparkles,
  IconEye,
} from "@tabler/icons-react";
import {
  PARCEL_VARIANTS,
  ParcelVariant,
  INSTAGRAM,
  formatIDR,
} from "@/data/catalog";

type FilterTab = "all" | "mix" | "candle";

export default function ParcelCatalogSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [selectedParcel, setSelectedParcel] = useState<ParcelVariant | null>(null);
  const [selectedSubIdx, setSelectedSubIdx] = useState<number>(0);
  const [courierPref, setCourierPref] = useState<"instan" | "ekspedisi">("instan");

  const filtered =
    activeTab === "all"
      ? PARCEL_VARIANTS
      : PARCEL_VARIANTS.filter((p) => p.category === activeTab);

  const openModal = (parcel: ParcelVariant) => {
    setSelectedParcel(parcel);
    setSelectedSubIdx(0);
    setCourierPref(parcel.category === "candle" ? "ekspedisi" : "instan");
  };

  const activeSub =
    selectedParcel?.subOptions && selectedParcel.subOptions[selectedSubIdx]
      ? selectedParcel.subOptions[selectedSubIdx]
      : null;

  const activePrice = activeSub ? activeSub.price : selectedParcel?.price ?? 0;

  const buildOrderMessage = () => {
    if (!selectedParcel) return "";
    const variantLine = activeSub
      ? `${selectedParcel.name} — ${activeSub.label}`
      : selectedParcel.name;
    const deliveryNote =
      selectedParcel.category === "candle"
        ? "Ekspedisi Reguler / Instan (Paket Khusus Lilin — 100% Anti-Basi)"
        : courierPref === "instan"
        ? "Instan / Sameday / Paxel (Kopi Susu Siap Minum Dingin)"
        : "Ekspedisi Reguler JNE/J&T/SiCepat (Format DIY Kopi Susu Kit + UHT Ber-Sleeve)";

    return [
      "Halo Flourish by Nad × Matchya! Saya ingin memesan Parcel Lebaran:",
      `• Paket: ${variantLine}`,
      `• Estimasi Harga: ${formatIDR(activePrice)}`,
      `• Pilihan Kirim: ${deliveryNote}`,
      "• Jumlah: 1 paket",
      "• Nama / Kota Tujuan: ",
      "• Ucapan di Kartu (Untuk / Dari): ",
    ].join("\n");
  };

  const handleCopyOrder = async () => {
    const text = buildOrderMessage();
    try {
      await navigator.clipboard.writeText(text);
      notifications.show({
        title: "Format pesanan disalin",
        message: "Silakan tempel langsung ke DM @flourish.bynad atau @matchyataste.",
        color: "teal",
      });
    } catch {
      notifications.show({
        title: "Salin manual",
        message: "Pilih dan salin teks ringkasan pesanan di kotak bawah.",
        color: "yellow",
      });
    }
  };

  return (
    <section id="parcel-lebaran" className="py-20 px-4 sm:px-6 bg-[#F8F5EF]">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E6EDE4] text-[#38523E] text-xs font-semibold tracking-widest uppercase mb-3">
            <IconSparkles size={14} /> Edisi Idul Fitri • Matchya × Flourish
          </span>
          <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#3A2A20] leading-tight mb-3">
            Katalog Parcel Lebaran
          </h2>
          <p className="text-sm sm:text-base text-[#5E564E] leading-relaxed">
            Pilih paket kolaborasi <strong>Kopi Susu Matchya + Scented Candle Flourish</strong> atau{" "}
            <strong>Paket Khusus Lilin (100% anti-basi)</strong> untuk kiriman seluruh Indonesia.
            Seluruh kemasan hadir dalam palet sage, krem, &amp; kraft dengan branding resmi{" "}
            <span className="font-semibold text-[#38523E]">@flourish.bynad</span> &amp;{" "}
            <span className="font-semibold text-[#38523E]">@matchyataste</span>.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {[
            { id: "all", label: `Semua Paket (${PARCEL_VARIANTS.length})` },
            {
              id: "mix",
              label: `Mix Kopi Susu + Lilin (${PARCEL_VARIANTS.filter((p) => p.category === "mix").length})`,
            },
            {
              id: "candle",
              label: `Khusus Lilin • Anti-Basi (${PARCEL_VARIANTS.filter((p) => p.category === "candle").length})`,
            },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as FilterTab)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition cursor-pointer border ${
                  active
                    ? "bg-[#38523E] text-white border-[#38523E] shadow-sm"
                    : "bg-white text-[#3A2A20] border-[#DFD7C8] hover:border-[#38523E]/50"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((parcel) => {
            const badgeClass =
              parcel.badgeTone === "gold"
                ? "bg-[#FDF3E7] text-[#8E5611] border border-[#E5C690]"
                : parcel.badgeTone === "emerald"
                ? "bg-[#E6F2EA] text-[#225735] border border-[#B5D6BF]"
                : "bg-[#E6EDE4] text-[#38523E] border border-[#BDD0BA]";

            return (
              <article
                key={parcel.id}
                className="group bg-white rounded-2xl border border-[#E5DEC9] overflow-hidden shadow-sm hover:shadow-xl transition duration-300 flex flex-col"
              >
                {/* Image container */}
                <div
                  onClick={() => openModal(parcel)}
                  className="relative aspect-[4/3] bg-[#F5F0E6] overflow-hidden cursor-pointer"
                >
                  <img
                    src={parcel.image}
                    alt={parcel.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span
                    className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full shadow-sm ${badgeClass}`}
                  >
                    {parcel.badge}
                  </span>
                  <span className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm text-[#38523E] text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
                    <IconEye size={13} /> Detail
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-editorial text-2xl font-semibold text-[#3A2A20] leading-snug">
                      {parcel.name}
                    </h3>
                  </div>
                  <p className="text-xs text-[#6E8A6E] font-semibold uppercase tracking-wide mb-2">
                    {parcel.subtitle}
                  </p>

                  <div className="mb-3">
                    <div className="text-xl font-bold text-[#38523E]">
                      {parcel.priceLabel ?? formatIDR(parcel.price)}
                    </div>
                    {parcel.savingsNote && (
                      <div className="text-xs text-[#9A5B13] font-medium mt-0.5">
                        {parcel.savingsNote}
                      </div>
                    )}
                  </div>

                  {/* Specs pills */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    <span className="inline-flex items-center gap-1 text-[11px] bg-[#F6F2EA] text-[#4E463F] px-2.5 py-1 rounded-md">
                      <IconPackage size={12} /> {parcel.boxModel}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] bg-[#E6EDE4]/70 text-[#38523E] px-2.5 py-1 rounded-md font-medium">
                      <IconTruck size={12} /> {parcel.courierLabel}
                    </span>
                  </div>

                  {/* Contents preview */}
                  <ul className="space-y-1.5 text-xs text-[#4F4740] mb-5 flex-1">
                    {parcel.items.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <IconCheck
                          size={14}
                          className="text-[#38523E] shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => openModal(parcel)}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#38523E] hover:bg-[#2C4231] text-white text-sm font-semibold transition cursor-pointer"
                  >
                    Lihat Detail &amp; Pesan
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Detail & Order Modal */}
      <Modal
        opened={!!selectedParcel}
        onClose={() => setSelectedParcel(null)}
        size="lg"
        radius="lg"
        centered
        title={
          <span className="font-editorial text-2xl font-semibold text-[#3A2A20]">
            {selectedParcel?.name}
          </span>
        }
      >
        {selectedParcel && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
              <div className="rounded-xl overflow-hidden border border-[#E5DEC9] bg-[#F8F5EF]">
                <img
                  src={selectedParcel.image}
                  alt={selectedParcel.name}
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <div className="space-y-2.5">
                <div className="text-2xl font-bold text-[#38523E]">
                  {formatIDR(activePrice)}
                </div>
                <p className="text-xs text-[#5E564E] leading-relaxed">
                  {selectedParcel.highlight}
                </p>
                <div className="text-xs bg-[#F8F5EF] border border-[#E5DEC9] rounded-lg p-2.5 space-y-1">
                  <div>
                    <strong>Kemasan:</strong>{" "}
                    {activeSub ? activeSub.boxSpec : `${selectedParcel.boxModel} (${selectedParcel.dimensions})`}
                  </div>
                  <div>
                    <strong>Kurir:</strong> {selectedParcel.courierLabel}
                  </div>
                </div>
              </div>
            </div>

            {/* Sub-options selector if available */}
            {selectedParcel.subOptions && (
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#38523E] mb-2">
                  Pilih Varian Isi / Kemasan:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedParcel.subOptions.map((opt, idx) => (
                    <button
                      key={opt.label}
                      onClick={() => setSelectedSubIdx(idx)}
                      className={`text-left p-2.5 rounded-xl border text-xs transition cursor-pointer ${
                        selectedSubIdx === idx
                          ? "bg-[#E6EDE4] border-[#38523E] text-[#28422E]"
                          : "bg-white border-[#E5DEC9] text-[#4E463F] hover:border-[#38523E]/40"
                      }`}
                    >
                      <div className="font-bold flex justify-between gap-2">
                        <span>{opt.label}</span>
                        <span className="text-[#38523E] shrink-0">
                          {formatIDR(opt.price)}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#5E564E] mt-0.5">
                        {opt.contents}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Shipping mode selector for Mix parcels */}
            {selectedParcel.category === "mix" && (
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#38523E] mb-2">
                  Pilih Format Minuman Sesuai Pengiriman:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    onClick={() => setCourierPref("instan")}
                    className={`text-left p-2.5 rounded-xl border text-xs transition cursor-pointer ${
                      courierPref === "instan"
                        ? "bg-[#E6EDE4] border-[#38523E]"
                        : "bg-white border-[#E5DEC9]"
                    }`}
                  >
                    <div className="font-bold text-[#38523E]">
                      Instan / Sameday / Paxel (≤ 24 jam)
                    </div>
                    <div className="text-[11px] text-[#5E564E]">
                      Kopi Susu siap minum dingin + thermal &amp; ice gel
                    </div>
                  </button>
                  <button
                    onClick={() => setCourierPref("ekspedisi")}
                    className={`text-left p-2.5 rounded-xl border text-xs transition cursor-pointer ${
                      courierPref === "ekspedisi"
                        ? "bg-[#E6EDE4] border-[#38523E]"
                        : "bg-white border-[#E5DEC9]"
                    }`}
                  >
                    <div className="font-bold text-[#38523E]">
                      Ekspedisi Reguler (JNE / J&amp;T / SiCepat)
                    </div>
                    <div className="text-[11px] text-[#5E564E]">
                      DIY Kopi Susu Kit (konsentrat + UHT ber-sleeve) — 100% anti-basi
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* Full item checklist */}
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#38523E] mb-1.5">
                Kelengkapan Paket:
              </div>
              <ul className="space-y-1 text-xs text-[#4F4740]">
                {selectedParcel.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <IconCheck size={14} className="text-[#38523E] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Order message preview + actions */}
            <div className="bg-[#F8F5EF] border border-[#DFD7C8] rounded-xl p-3">
              <div className="text-[11px] font-semibold text-[#6E8A6E] uppercase mb-1">
                Format Pesanan Siap Kirim via DM Instagram:
              </div>
              <pre className="text-xs text-[#3A2A20] whitespace-pre-wrap font-sans leading-relaxed">
                {buildOrderMessage()}
              </pre>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={handleCopyOrder}
                className="flex-1 min-w-[160px] py-2.5 px-4 rounded-xl bg-[#38523E] hover:bg-[#2C4231] text-white text-sm font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <IconCopy size={16} /> Salin Format Pesanan
              </button>
              <a
                href={INSTAGRAM.flourish.url}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 rounded-xl border border-[#38523E] text-[#38523E] hover:bg-[#E6EDE4] text-sm font-semibold flex items-center justify-center gap-1.5 transition"
              >
                <IconBrandInstagram size={16} /> DM {INSTAGRAM.flourish.handle}
              </a>
              <a
                href={INSTAGRAM.matchya.url}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 rounded-xl border border-[#B99246] text-[#7B4A36] hover:bg-[#FDF3E7] text-sm font-semibold flex items-center justify-center gap-1.5 transition"
              >
                <IconBrandInstagram size={16} /> DM {INSTAGRAM.matchya.handle}
              </a>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
