"use client";

import { useState } from "react";
import { notifications } from "@mantine/notifications";
import {
  IconPlus,
  IconMinus,
  IconCopy,
  IconBrandInstagram,
  IconGift,
  IconSnowflake,
  IconRefresh,
} from "@tabler/icons-react";
import {
  SINGLE_PRODUCTS,
  CUSTOM_PACKAGING_OPTIONS,
  INSTAGRAM,
  formatIDR,
} from "@/data/catalog";

export default function CustomParcelBuilder() {
  const [quantities, setQuantities] = useState<Record<string, number>>({
    "kopi-500ml": 1,
    "amber-jar": 1,
  });
  const [packagingId, setPackagingId] = useState<string>("box-small");
  const [addThermalPouch, setAddThermalPouch] = useState<boolean>(false);
  const [shippingMode, setShippingMode] = useState<"instan" | "ekspedisi">("instan");

  const updateQty = (id: string, delta: number) => {
    setQuantities((prev) => {
      const next = Math.max(0, Math.min(10, (prev[id] || 0) + delta));
      return { ...prev, [id]: next };
    });
  };

  const resetBuilder = () => {
    setQuantities({});
    setPackagingId("box-small");
    setAddThermalPouch(false);
  };

  const selectedItems = SINGLE_PRODUCTS.filter((p) => (quantities[p.id] || 0) > 0);
  const totalCount = selectedItems.reduce((sum, p) => sum + (quantities[p.id] || 0), 0);
  const hasDrink = selectedItems.some((p) => p.category === "drink");
  const has1L = (quantities["kopi-1l"] || 0) > 0;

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
      "Halo Flourish by Nad × Matchya! Saya ingin pesan CUSTOM PARCEL LEBARAN:",
      ...selectedItems.map(
        (p) =>
          `• ${quantities[p.id]}× ${p.name} (${formatIDR(p.price * quantities[p.id])})`
      ),
      `• Kemasan: ${selectedPkg.name} (${formatIDR(selectedPkg.price)})`,
    ];
    if (thermalFee > 0) {
      lines.push(`• Tambahan: Pouch Termal Kanvas + Ice Gel (${formatIDR(thermalFee)})`);
    }
    if (hasDrink) {
      lines.push(
        `• Format Minuman: ${
          shippingMode === "instan"
            ? "Instan/Sameday (Kopi Susu Siap Minum)"
            : "Ekspedisi Reguler (DIY Kopi Susu Kit + UHT Ber-Sleeve)"
        }`
      );
    }
    lines.push(`• Total Estimasi: ${formatIDR(grandTotal)}`);
    lines.push("• Nama / Kota Tujuan: ");
    return lines.join("\n");
  };

  const handleCopy = async () => {
    if (totalCount === 0) {
      notifications.show({
        title: "Belum ada produk dipilih",
        message: "Pilih minimal 1 produk satuan terlebih dahulu.",
        color: "orange",
      });
      return;
    }
    try {
      await navigator.clipboard.writeText(buildCustomSummary());
      notifications.show({
        title: "Ringkasan Custom Parcel disalin!",
        message: "Silakan kirim ke DM @flourish.bynad atau @matchyataste.",
        color: "teal",
      });
    } catch {
      notifications.show({
        title: "Gagal menyalin otomatis",
        message: "Silakan salin manual daftar pesanan Anda.",
        color: "yellow",
      });
    }
  };

  return (
    <section id="custom-parcel" className="py-20 px-4 sm:px-6 bg-white border-y border-[#E6DFD3]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FDF3E7] text-[#8E5611] text-xs font-semibold tracking-widest uppercase mb-3">
            <IconGift size={14} /> Build Your Own Hamper
          </span>
          <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#3A2A20] mb-3">
            Racik Custom Parcel &amp; Beli Satuan
          </h2>
          <p className="text-sm sm:text-base text-[#5E564E]">
            Ingin kombinasi isi sendiri di luar paket preset? Pilih produk satuan yang Anda mau,
            tentukan model box atau <strong>Tas Rotan Berornamen</strong>, lalu hitung totalnya secara langsung.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Product Picker + Packaging Picker */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Products */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-editorial text-2xl font-semibold text-[#38523E]">
                  1. Pilih Produk Satuan
                </h3>
                <button
                  onClick={resetBuilder}
                  className="text-xs text-[#6B645C] hover:text-[#38523E] flex items-center gap-1 cursor-pointer"
                >
                  <IconRefresh size={13} /> Reset
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {SINGLE_PRODUCTS.map((prod) => {
                  const qty = quantities[prod.id] || 0;
                  return (
                    <div
                      key={prod.id}
                      className={`p-3.5 rounded-xl border transition flex items-center justify-between gap-3 ${
                        qty > 0
                          ? "bg-[#F4F8F3] border-[#38523E]"
                          : "bg-[#FAF8F4] border-[#E5DEC9]"
                      }`}
                    >
                      <div className="min-w-0">
                        <span
                          className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-1 ${
                            prod.brand === "Matchya"
                              ? "bg-[#E6EDE4] text-[#38523E]"
                              : "bg-[#FDF3E7] text-[#8E5611]"
                          }`}
                        >
                          {prod.brand}
                        </span>
                        <div className="font-semibold text-sm text-[#3A2A20] leading-snug">
                          {prod.name}
                        </div>
                        <div className="text-[11px] text-[#6B645C]">{prod.size}</div>
                        <div className="text-sm font-bold text-[#38523E] mt-1">
                          {formatIDR(prod.price)}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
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
            </div>

            {/* Step 2: Packaging */}
            <div>
              <h3 className="font-editorial text-2xl font-semibold text-[#38523E] mb-3">
                2. Pilih Kemasan Parcel (Add-on)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CUSTOM_PACKAGING_OPTIONS.map((pkg) => {
                  const active = packagingId === pkg.id;
                  const warn1L = has1L && pkg.id === "box-small";
                  return (
                    <button
                      key={pkg.id}
                      onClick={() => setPackagingId(pkg.id)}
                      className={`text-left p-3.5 rounded-xl border transition cursor-pointer ${
                        active
                          ? "bg-[#E6EDE4] border-[#38523E] shadow-sm"
                          : "bg-[#FAF8F4] border-[#E5DEC9] hover:border-[#38523E]/40"
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2">
                        <span className="font-bold text-sm text-[#3A2A20]">{pkg.name}</span>
                        <span className="text-sm font-bold text-[#38523E] shrink-0">
                          +{formatIDR(pkg.price)}
                        </span>
                      </div>
                      <div className="text-[11px] font-medium text-[#6E8A6E] mt-0.5">
                        {pkg.capacity}
                      </div>
                      <p className="text-[11px] text-[#5E564E] mt-1 leading-relaxed">
                        {pkg.desc}
                      </p>
                      {warn1L && (
                        <div className="text-[11px] font-semibold text-[#9A5B13] mt-1">
                          *Botol 1 Liter disarankan memakai Box Large atau Tas Rotan.
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Optional Thermal Pouch + Shipping mode */}
              {hasDrink && (
                <div className="mt-4 p-4 rounded-xl bg-[#F8F5EF] border border-[#E5DEC9] space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setShippingMode("instan")}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                        shippingMode === "instan"
                          ? "bg-[#38523E] text-white border-[#38523E]"
                          : "bg-white text-[#3A2A20] border-[#DFD7C8]"
                      }`}
                    >
                      Instan / Sameday (Kopi Siap Minum)
                    </button>
                    <button
                      onClick={() => {
                        setShippingMode("ekspedisi");
                        setAddThermalPouch(false);
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                        shippingMode === "ekspedisi"
                          ? "bg-[#38523E] text-white border-[#38523E]"
                          : "bg-white text-[#3A2A20] border-[#DFD7C8]"
                      }`}
                    >
                      Ekspedisi Reguler (DIY Kopi Susu Kit — Anti Basi)
                    </button>
                  </div>

                  {shippingMode === "instan" && (
                    <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#3A2A20]">
                      <input
                        type="checkbox"
                        checked={addThermalPouch}
                        onChange={(e) => setAddThermalPouch(e.target.checked)}
                        className="mt-0.5 accent-[#38523E]"
                      />
                      <span>
                        <strong className="inline-flex items-center gap-1 text-[#38523E]">
                          <IconSnowflake size={13} /> Tambah Pouch Termal Kanvas + Ice Gel (+Rp 35.000)
                        </strong>{" "}
                        — pouch kanvas reusable berlogo Matchya dengan insulasi foil di dalam.
                      </span>
                    </label>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right: Live Summary Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-[#F8F5EF] rounded-2xl border border-[#DFD7C8] p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-[#DFD7C8] pb-3 mb-4">
                <h3 className="font-editorial text-2xl font-semibold text-[#3A2A20]">
                  Ringkasan Custom Parcel
                </h3>
                <span className="text-xs font-bold bg-[#E6EDE4] text-[#38523E] px-2.5 py-1 rounded-full">
                  {totalCount} item
                </span>
              </div>

              {totalCount === 0 ? (
                <p className="text-sm text-[#6B645C] py-8 text-center">
                  Pilih produk di sebelah kiri untuk melihat estimasi harga custom parcel Anda.
                </p>
              ) : (
                <div className="space-y-3 text-sm">
                  <ul className="space-y-2 border-b border-[#E5DEC9] pb-3">
                    {selectedItems.map((p) => (
                      <li key={p.id} className="flex justify-between gap-2 text-xs">
                        <span className="text-[#3A2A20]">
                          <strong>{quantities[p.id]}×</strong> {p.name}
                        </span>
                        <span className="font-semibold text-[#38523E] shrink-0">
                          {formatIDR(p.price * quantities[p.id])}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex justify-between text-xs text-[#5E564E]">
                    <span>{selectedPkg.name}</span>
                    <span className="font-semibold text-[#3A2A20]">
                      +{formatIDR(selectedPkg.price)}
                    </span>
                  </div>

                  {thermalFee > 0 && (
                    <div className="flex justify-between text-xs text-[#5E564E]">
                      <span>Pouch Termal Kanvas + Ice Gel</span>
                      <span className="font-semibold text-[#3A2A20]">
                        +{formatIDR(thermalFee)}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between items-baseline pt-3 border-t border-[#DFD7C8]">
                    <span className="font-semibold text-[#3A2A20]">Total Estimasi</span>
                    <span className="font-editorial text-3xl font-bold text-[#38523E]">
                      {formatIDR(grandTotal)}
                    </span>
                  </div>

                  <div className="text-[11px] text-[#7D480A] bg-[#FDF3E7] border border-[#E5C690] rounded-lg p-2.5">
                    <strong>Tips Hemat:</strong> Paket preset di katalog atas lebih hemat{" "}
                    <strong>Rp 5.000 – Rp 52.000</strong> dibanding meracik isi yang sama secara satuan.
                  </div>
                </div>
              )}

              <div className="mt-5 space-y-2.5">
                <button
                  onClick={handleCopy}
                  className="w-full py-3 px-4 rounded-xl bg-[#38523E] hover:bg-[#2C4231] text-white text-sm font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <IconCopy size={16} /> Salin Ringkasan &amp; Pesan
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={INSTAGRAM.flourish.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 rounded-xl border border-[#38523E] text-[#38523E] hover:bg-[#E6EDE4] text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                  >
                    <IconBrandInstagram size={15} /> {INSTAGRAM.flourish.handle}
                  </a>
                  <a
                    href={INSTAGRAM.matchya.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 rounded-xl border border-[#B99246] text-[#7B4A36] hover:bg-[#FDF3E7] text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                  >
                    <IconBrandInstagram size={15} /> {INSTAGRAM.matchya.handle}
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
