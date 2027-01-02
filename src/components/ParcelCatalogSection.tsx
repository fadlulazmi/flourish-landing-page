"use client";

import { useState } from "react";
import { Modal } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import {
  IconCheck,
  IconCopy,
  IconBrandInstagram,
  IconTruck,
  IconBolt,
  IconArrowRight,
} from "@tabler/icons-react";
import {
  PARCEL_VARIANTS,
  DRINK_FLAVORS,
  ParcelVariant,
  DrinkFlavor,
  INSTAGRAM,
  formatIDR,
} from "@/data/catalog";

type FilterTab = "all" | "mix" | "candle";

export default function ParcelCatalogSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [selectedParcel, setSelectedParcel] = useState<ParcelVariant | null>(null);
  const [selectedSubIdx, setSelectedSubIdx] = useState<number>(0);
  const [selectedFlavor, setSelectedFlavor] = useState<DrinkFlavor>("Kopi Susu Aren");

  const filtered =
    activeTab === "all"
      ? PARCEL_VARIANTS
      : PARCEL_VARIANTS.filter((p) => p.category === activeTab);

  const openModal = (parcel: ParcelVariant) => {
    setSelectedParcel(parcel);
    setSelectedSubIdx(0);
    setSelectedFlavor("Kopi Susu Aren");
  };

  const activeSub =
    selectedParcel?.subOptions && selectedParcel.subOptions[selectedSubIdx]
      ? selectedParcel.subOptions[selectedSubIdx]
      : null;

  const activePrice = activeSub ? activeSub.price : selectedParcel?.price ?? 0;
  const activeBoxSpec = activeSub ? activeSub.boxSpec : selectedParcel?.boxSpec ?? "";
  const activeSavings = activeSub?.savings ?? selectedParcel?.savingsNote;
  const activeItems = (activeSub ? activeSub.items : selectedParcel?.items ?? []).map((line) =>
    selectedParcel?.category === "mix"
      ? line.replace("Minuman Matchya", `${selectedFlavor} Matchya`)
      : line
  );

  const buildOrderMessage = () => {
    if (!selectedParcel) return "";
    const variantLine = activeSub
      ? `${selectedParcel.name} (${activeSub.label})`
      : selectedParcel.name;
    const lines = [
      "Halo Flourish by Nad × Matchya, saya mau pesan Parcel Lebaran:",
      `• Paket: ${variantLine}`,
      ...(selectedParcel.category === "mix" ? [`• Minuman: ${selectedFlavor}`] : []),
      `• Harga: ${formatIDR(activePrice)}`,
      `• Pengiriman: ${selectedParcel.delivery}`,
      "• Jumlah: 1 paket",
      "• Nama & Alamat: ",
    ];
    return lines.join("\n");
  };

  const handleCopyOrder = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderMessage());
      notifications.show({
        title: "Format pesanan disalin",
        message: "Tempel langsung ke DM @flourish.bynad atau @matchyataste.",
        color: "teal",
      });
    } catch {
      notifications.show({
        title: "Gagal menyalin",
        message: "Silakan hubungi kami langsung via DM Instagram.",
        color: "yellow",
      });
    }
  };

  return (
    <section id="parcel-lebaran" className="scroll-mt-20 py-16 sm:py-20 px-4 sm:px-6 bg-[#F8F5EF]">
      <div className="max-w-7xl mx-auto">
        {/* Clean Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#6E8A6E] mb-2">
            Edisi Idul Fitri • Matchya × Flourish
          </p>
          <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#3A2A20] mb-2.5">
            Katalog Parcel Lebaran
          </h2>
          <p className="text-sm text-[#5E564E]">
            Paket minuman khusus <strong>Instan &amp; Same-Day</strong> • Paket khusus lilin siap{" "}
            <strong>Ekspedisi Nasional</strong>.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {[
            { id: "all", label: `Semua (${PARCEL_VARIANTS.length})` },
            {
              id: "mix",
              label: `Minuman + Lilin (${PARCEL_VARIANTS.filter((p) => p.category === "mix").length})`,
            },
            {
              id: "candle",
              label: `Khusus Lilin (${PARCEL_VARIANTS.filter((p) => p.category === "candle").length})`,
            },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as FilterTab)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition cursor-pointer border ${
                  active
                    ? "bg-[#38523E] text-white border-[#38523E]"
                    : "bg-white text-[#3A2A20] border-[#DFD7C8] hover:border-[#38523E]/50"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Minimal, Scannable Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((parcel) => (
            <article
              key={parcel.id}
              onClick={() => openModal(parcel)}
              className="group bg-white rounded-2xl border border-[#E5DEC9] overflow-hidden hover:shadow-lg transition duration-300 flex flex-col cursor-pointer"
            >
              <div className="relative aspect-[4/3] bg-[#F5F0E6] overflow-hidden">
                <img
                  src={parcel.image}
                  alt={parcel.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                {parcel.tag && (
                  <span className="absolute top-3 left-3 bg-white/92 backdrop-blur-xs text-[#38523E] text-[11px] font-semibold px-2.5 py-0.5 rounded-full shadow-xs">
                    {parcel.tag}
                  </span>
                )}
              </div>

              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-editorial text-xl font-semibold text-[#3A2A20] leading-snug">
                  {parcel.name}
                </h3>
                <p className="text-xs text-[#6B645C] mt-1 line-clamp-1">
                  {parcel.shortDesc}
                </p>

                <div className="mt-3 text-lg font-bold text-[#38523E]">
                  {parcel.priceLabel ?? formatIDR(parcel.price)}
                </div>

                <div className="mt-auto pt-3 flex items-center justify-between border-t border-[#F0EAE0] text-xs">
                  <span
                    className={`inline-flex items-center gap-1 font-medium ${
                      parcel.category === "mix" ? "text-[#8E5611]" : "text-[#2A623D]"
                    }`}
                  >
                    {parcel.category === "mix" ? (
                      <IconBolt size={13} />
                    ) : (
                      <IconTruck size={13} />
                    )}
                    {parcel.delivery}
                  </span>
                  <span className="text-[#38523E] font-semibold inline-flex items-center gap-0.5 group-hover:translate-x-0.5 transition">
                    Detail <IconArrowRight size={13} />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Streamlined, Airy Detail Modal */}
      <Modal
        opened={!!selectedParcel}
        onClose={() => setSelectedParcel(null)}
        size="lg"
        radius="lg"
        centered
        padding="lg"
        withCloseButton
        title={null}
        styles={{ close: { outline: "none", boxShadow: "none" } }}
      >
        {selectedParcel && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Left: Visual + Compact Meta */}
            <div className="md:col-span-5 space-y-2.5">
              <div className="rounded-xl overflow-hidden bg-[#F5F0E6] border border-[#E5DEC9]">
                <img
                  src={selectedParcel.image}
                  alt={selectedParcel.name}
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-medium ${
                    selectedParcel.category === "mix"
                      ? "bg-[#FDF3E7] text-[#8E5611]"
                      : "bg-[#E6F2EA] text-[#225735]"
                  }`}
                >
                  {selectedParcel.category === "mix" ? (
                    <IconBolt size={12} />
                  ) : (
                    <IconTruck size={12} />
                  )}
                  {selectedParcel.delivery}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#F5F0E6] text-[#5E564E]">
                  {activeBoxSpec}
                </span>
              </div>
            </div>

            {/* Right: Crisp Info, Pill Selectors, Actions */}
            <div className="md:col-span-7 space-y-4">
              <div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#3A2A20] leading-tight">
                  {selectedParcel.name}
                </h3>
                <div className="flex items-baseline gap-2.5 mt-1">
                  <span className="text-2xl font-bold text-[#38523E]">
                    {formatIDR(activePrice)}
                  </span>
                  {activeSavings && (
                    <span className="text-xs font-medium text-[#9A5B13]">
                      {activeSavings}
                    </span>
                  )}
                </div>
              </div>

              {/* Sub-option Pills */}
              {selectedParcel.subOptions && (
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B645C] mb-1.5">
                    Pilih Varian
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedParcel.subOptions.map((opt, idx) => (
                      <button
                        key={opt.label}
                        onClick={() => setSelectedSubIdx(idx)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer flex items-center justify-between gap-1 ${
                          selectedSubIdx === idx
                            ? "bg-[#38523E] text-white border-[#38523E]"
                            : "bg-white text-[#3A2A20] border-[#DFD7C8] hover:border-[#38523E]"
                        }`}
                      >
                        <span className="truncate">{opt.label}</span>
                        <span className="shrink-0 opacity-90">{formatIDR(opt.price)}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Drink Flavor Picker (Mix Only) */}
              {selectedParcel.category === "mix" && (
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B645C] mb-1.5">
                    Pilihan Minuman
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {DRINK_FLAVORS.map((flavor) => (
                      <button
                        key={flavor}
                        onClick={() => setSelectedFlavor(flavor)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition cursor-pointer ${
                          selectedFlavor === flavor
                            ? "bg-[#E6EDE4] text-[#28422E] border-[#38523E] font-semibold"
                            : "bg-white text-[#4E463F] border-[#DFD7C8] hover:border-[#38523E]/50"
                        }`}
                      >
                        {flavor}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Minimal Contents List */}
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B645C] mb-1.5">
                  Isi Paket
                </div>
                <ul className="space-y-1 text-xs text-[#4F4740]">
                  {activeItems.map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <IconCheck size={13} className="text-[#38523E] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Clean CTA */}
              <div className="pt-2 space-y-2.5">
                <button
                  onClick={handleCopyOrder}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#38523E] hover:bg-[#2C4231] text-white text-sm font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <IconCopy size={16} /> Salin Format Pesanan
                </button>
                <div className="flex items-center justify-center gap-3 text-xs text-[#6B645C] whitespace-nowrap">
                  <span>DM:</span>
                  <a
                    href={INSTAGRAM.flourish.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#38523E] hover:underline"
                  >
                    <IconBrandInstagram size={14} /> {INSTAGRAM.flourish.handle}
                  </a>
                  <a
                    href={INSTAGRAM.matchya.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#7B4A36] hover:underline"
                  >
                    <IconBrandInstagram size={14} /> {INSTAGRAM.matchya.handle}
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
