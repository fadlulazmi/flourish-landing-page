"use client";

import { useState } from "react";
import { notifications } from "@mantine/notifications";
import {
  IconPlus,
  IconMinus,
  IconCopy,
  IconBrandInstagram,
  IconBrandWhatsapp,
  IconSnowflake,
  IconRefresh,
  IconBolt,
  IconTruck,
} from "@tabler/icons-react";
import {
  SINGLE_PRODUCTS,
  CUSTOM_PACKAGING_OPTIONS,
  DRINK_FLAVORS,
  DrinkFlavor,
  INSTAGRAM,
  STORE_INFO,
  buildWhatsAppUrl,
  formatIDR,
} from "@/data/catalog";

export default function CustomParcelBuilder() {
  const [quantities, setQuantities] = useState<Record<string, number>>({
    "drink-500ml": 1,
    "amber-jar": 1,
  });
  const [drinkFlavor, setDrinkFlavor] = useState<DrinkFlavor>("Kopi Susu Aren");
  const [packagingId, setPackagingId] = useState<string>("box-small");
  const [addThermalPouch, setAddThermalPouch] = useState<boolean>(false);

  const updateQty = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, Math.min(10, (prev[id] || 0) + delta)),
    }));
  };

  const resetBuilder = () => {
    setQuantities({});
    setPackagingId("box-small");
    setAddThermalPouch(false);
  };

  const selectedItems = SINGLE_PRODUCTS.filter((p) => (quantities[p.id] || 0) > 0);
  const totalCount = selectedItems.reduce((sum, p) => sum + (quantities[p.id] || 0), 0);
  const hasDrink = selectedItems.some((p) => p.category === "drink");
  const has1L = (quantities["drink-1l"] || 0) > 0;

  const productSubtotal = selectedItems.reduce(
    (sum, p) => sum + p.price * (quantities[p.id] || 0),
    0
  );
  const selectedPkg =
    CUSTOM_PACKAGING_OPTIONS.find((pkg) => pkg.id === packagingId) ??
    CUSTOM_PACKAGING_OPTIONS[0];
  const thermalFee = addThermalPouch && hasDrink ? 35000 : 0;
  const grandTotal =
    totalCount > 0 ? productSubtotal + selectedPkg.price + thermalFee : 0;

  const buildCustomSummary = () => {
    if (totalCount === 0) return "";
    const lines = [
      "Halo Flourish by Nad × Matchya, saya mau pesan CUSTOM PARCEL:",
      ...selectedItems.map((p) => {
        const label =
          p.category === "drink"
            ? p.name.replace("Minuman Matchya", `${drinkFlavor} Matchya`)
            : p.name;
        return `• ${quantities[p.id]}× ${label} (${formatIDR(p.price * quantities[p.id])})`;
      }),
      `• Kemasan: ${selectedPkg.name} (${formatIDR(selectedPkg.price)})`,
      ...(thermalFee > 0 ? [`• Pouch Termal Kanvas + Ice Gel (${formatIDR(thermalFee)})`] : []),
      `• Pengiriman: ${hasDrink ? "Instan / Same-Day" : "Ekspedisi / Instan"}`,
      `• Total: ${formatIDR(grandTotal)}`,
      "• Nama & Alamat: ",
    ];
    return lines.join("\n");
  };

  const handleCopy = async () => {
    if (totalCount === 0) {
      notifications.show({
        title: "Belum ada produk",
        message: "Pilih minimal 1 produk terlebih dahulu.",
        color: "orange",
      });
      return;
    }
    try {
      await navigator.clipboard.writeText(buildCustomSummary());
      notifications.show({
        title: "Ringkasan disalin",
        message: "Tempel ke WhatsApp atau DM @flourish.bynad / @matchyataste.",
        color: "teal",
      });
    } catch {
      notifications.show({
        title: "Gagal menyalin",
        message: "Gunakan tombol Pesan via WhatsApp langsung.",
        color: "yellow",
      });
    }
  };

  return (
    <section id="custom-parcel" className="scroll-mt-20 py-16 sm:py-20 px-4 sm:px-6 bg-[#F8F5EF] border-t border-[#E6DFD3]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-10">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#8A500B] mb-2">
            Build Your Own Hamper
          </p>
          <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#3A2A20] mb-2">
            Racik Custom Parcel
          </h2>
          <p className="text-sm text-[#575049]">
            Pilih produk satuan, rasa minuman, dan kemasan sesuai kebutuhan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Picker */}
          <div className="lg:col-span-7 space-y-7">
            {/* Step 1 */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-editorial text-xl font-semibold text-[#38523E]">
                  1. Pilih Produk
                </h3>
                <button
                  onClick={resetBuilder}
                  className="text-xs text-[#575049] hover:text-[#38523E] flex items-center gap-1 cursor-pointer font-medium"
                >
                  <IconRefresh size={14} /> Reset
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SINGLE_PRODUCTS.map((prod) => {
                  const qty = quantities[prod.id] || 0;
                  return (
                    <div
                      key={prod.id}
                      className={`p-3.5 rounded-xl border transition flex items-center justify-between gap-3 ${
                        qty > 0
                          ? "bg-[#EFF5EE] border-[#38523E]"
                          : "bg-white border-[#E5DEC9]"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="font-semibold text-sm text-[#3A2A20] leading-snug">
                          {prod.name}
                        </div>
                        <div className="text-xs text-[#575049]">{prod.size}</div>
                        <div className="text-sm font-bold text-[#38523E] mt-0.5">
                          {formatIDR(prod.price)}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          aria-label={`Kurangi ${prod.name}`}
                          onClick={() => updateQty(prod.id, -1)}
                          className="w-8 h-8 rounded-lg border border-[#D4CBB9] bg-white hover:bg-[#EFEAE0] flex items-center justify-center text-[#3A2A20] cursor-pointer"
                        >
                          <IconMinus size={14} />
                        </button>
                        <span className="w-5 text-center text-sm font-bold text-[#3A2A20]">
                          {qty}
                        </span>
                        <button
                          aria-label={`Tambah ${prod.name}`}
                          onClick={() => updateQty(prod.id, 1)}
                          className="w-8 h-8 rounded-lg bg-[#38523E] hover:bg-[#2C4231] flex items-center justify-center text-white cursor-pointer"
                        >
                          <IconPlus size={14} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Drink flavor & thermal option when drink selected */}
              {hasDrink && (
                <div className="mt-3 p-3.5 rounded-xl bg-white border border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-semibold text-[#575049] mr-1">Rasa:</span>
                    {DRINK_FLAVORS.map((flavor) => (
                      <button
                        key={flavor}
                        onClick={() => setDrinkFlavor(flavor)}
                        className={`px-3 py-1 rounded-full text-xs font-medium border cursor-pointer transition ${
                          drinkFlavor === flavor
                            ? "bg-[#38523E] text-white border-[#38523E]"
                            : "bg-white text-[#3A2A20] border-[#DFD7C8]"
                        }`}
                      >
                        {flavor}
                      </button>
                    ))}
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-[#3A2A20]">
                    <input
                      type="checkbox"
                      checked={addThermalPouch}
                      onChange={(e) => setAddThermalPouch(e.target.checked)}
                      className="accent-[#38523E]"
                    />
                    <span className="inline-flex items-center gap-1 font-medium">
                      <IconSnowflake size={14} className="text-[#38523E]" /> Pouch Termal (+Rp 35rb)
                    </span>
                  </label>
                </div>
              )}
            </div>

            {/* Step 2: Packaging */}
            <div>
              <h3 className="font-editorial text-xl font-semibold text-[#38523E] mb-3">
                2. Pilih Kemasan
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {CUSTOM_PACKAGING_OPTIONS.map((pkg) => {
                  const active = packagingId === pkg.id;
                  const warn1L = has1L && pkg.id === "box-small";
                  return (
                    <button
                      key={pkg.id}
                      onClick={() => setPackagingId(pkg.id)}
                      className={`text-left p-3 rounded-xl border transition cursor-pointer ${
                        active
                          ? "bg-[#E6EDE4] border-[#38523E]"
                          : "bg-white border-[#E5DEC9] hover:border-[#38523E]/40"
                      }`}
                    >
                      <div className="font-semibold text-sm text-[#3A2A20]">{pkg.name}</div>
                      <div className="text-xs font-bold text-[#38523E] mt-0.5">
                        +{formatIDR(pkg.price)}
                      </div>
                      <div className="text-xs text-[#575049] mt-1 leading-snug">
                        {pkg.capacity}
                      </div>
                      {warn1L && (
                        <div className="text-xs font-semibold text-[#8A500B] mt-1">
                          Botol 1L → Box Large / Rotan
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Crisp Sticky Summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl border border-[#DFD7C8] p-5 shadow-xs">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E5DEC9]">
                <h3 className="font-editorial text-2xl font-semibold text-[#3A2A20]">
                  Ringkasan
                </h3>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${
                    hasDrink
                      ? "bg-[#FDF3E7] text-[#8A500B]"
                      : "bg-[#E6F2EA] text-[#225735]"
                  }`}
                >
                  {hasDrink ? <IconBolt size={13} /> : <IconTruck size={13} />}
                  {hasDrink ? "Instan & Same-Day" : "Bisa Ekspedisi"}
                </span>
              </div>

              {totalCount === 0 ? (
                <p className="text-sm text-[#575049] py-6 text-center">
                  Pilih produk untuk menghitung total.
                </p>
              ) : (
                <div className="space-y-2.5 text-xs">
                  {selectedItems.map((p) => (
                    <div key={p.id} className="flex justify-between gap-2">
                      <span className="text-[#3A2A20]">
                        {quantities[p.id]}×{" "}
                        {p.category === "drink"
                          ? p.name.replace("Minuman Matchya", `${drinkFlavor} Matchya`)
                          : p.name}
                      </span>
                      <span className="font-semibold text-[#38523E] shrink-0">
                        {formatIDR(p.price * quantities[p.id])}
                      </span>
                    </div>
                  ))}
                  <div className="flex justify-between text-[#575049] pt-2 border-t border-[#E5DEC9]">
                    <span>Kemasan {selectedPkg.name}</span>
                    <span>+{formatIDR(selectedPkg.price)}</span>
                  </div>
                  {thermalFee > 0 && (
                    <div className="flex justify-between text-[#575049]">
                      <span>Pouch Termal + Ice Gel</span>
                      <span>+{formatIDR(thermalFee)}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-baseline pt-3 border-t border-[#DFD7C8]">
                    <span className="text-sm font-semibold text-[#3A2A20]">Total</span>
                    <span className="font-editorial text-3xl font-bold text-[#38523E]">
                      {formatIDR(grandTotal)}
                    </span>
                  </div>
                  {hasDrink && (
                    <p className="text-xs text-[#575049] pt-1">
                      Kirim dari {STORE_INFO.origin} • Instan {STORE_INFO.instantHours}, Same-Day{" "}
                      {STORE_INFO.samedayHours}.
                    </p>
                  )}
                </div>
              )}

              <div className="mt-5 space-y-2.5">
                {totalCount > 0 ? (
                  <a
                    href={buildWhatsAppUrl(buildCustomSummary())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-xl bg-[#255C3B] hover:bg-[#1D4A2F] text-white text-sm font-semibold flex items-center justify-center gap-2 transition"
                  >
                    <IconBrandWhatsapp size={18} /> Pesan via WhatsApp
                  </a>
                ) : (
                  <button
                    onClick={handleCopy}
                    className="w-full py-3 px-4 rounded-xl bg-[#38523E]/40 text-white text-sm font-semibold flex items-center justify-center gap-2 cursor-not-allowed"
                  >
                    <IconBrandWhatsapp size={18} /> Pilih Produk Dulu
                  </button>
                )}

                <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#575049]">
                  <button
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 font-semibold text-[#38523E] hover:underline cursor-pointer"
                  >
                    <IconCopy size={14} /> Salin
                  </button>
                  <span>•</span>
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
        </div>
      </div>
    </section>
  );
}
