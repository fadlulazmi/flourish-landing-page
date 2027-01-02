import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ColorSchemeScript, MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "@mantine/carousel/styles.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://flourishbynad.tertanda.date"),
  title: "Flourish by Nad — Scented Candle & Parcel Lebaran Matchya × Flourish",
  description:
    "Scented candle soy wax hand-poured oleh @flourish.bynad & katalog Parcel Lebaran Matchya (@matchyataste) — Kopi Susu, Matcha & Milktea (Instan/Same-Day) serta paket khusus lilin siap ekspedisi.",
  openGraph: {
    title: "Flourish by Nad × Matchya — Parcel Lebaran & Scented Candle",
    description:
      "Hampers Lebaran minuman segar (Kopi Susu, Matcha, Milktea) + Scented Candle, paket khusus lilin anti-basi, dan Custom Parcel.",
    images: ["/parcel/varian-3-raya-signature-250k.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <ColorSchemeScript defaultColorScheme="light" />
      </head>
      <body className={`${playfair.variable} ${jakarta.variable} antialiased bg-[#F8F5EF] text-[#2D2926]`}>
        <MantineProvider
          defaultColorScheme="light"
          theme={{
            fontFamily: "var(--font-sans), sans-serif",
            headings: { fontFamily: "var(--font-serif), Georgia, serif" },
            primaryColor: "green",
          }}
        >
          <Notifications position="top-right" />
          {children}
        </MantineProvider>
      </body>
    </html>
  );
}
