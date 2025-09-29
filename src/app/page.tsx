"use client";
import { Button } from "@mantine/core";
import { Carousel } from '@mantine/carousel';
import { IconSearch, IconUser, IconShoppingBag, IconLeaf, IconFlask, IconBottle, IconCandle, IconChevronLeft, IconChevronRight, IconStar } from '@tabler/icons-react';
import { useRef } from 'react';
import Autoplay from "embla-carousel-autoplay";

// Carousel indicator style for active state
if (typeof window !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `.carousel-indicator[data-active='true'] { background: #7b7b6e !important; opacity: 1 !important; }`;
  document.head.appendChild(style);
}

// Mock data produk fall favorites
const fallFavorites = [
  {
    name: "Pumpkin Spice 16 Oz Candle",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
    label: "Best-Seller",
    rating: 5,
    reviews: 62,
    price: 38,
    discount: null,
    desc: "Buy One, Get One 50% Off",
    tags: ["Bakey", "Spiced"],
  },
  {
    name: "Pumpkin Spice Bundle",
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80",
    label: "Ships Free",
    rating: 5,
    reviews: 62,
    price: 72,
    discount: 76,
    desc: "Buy One, Get One 50% Off",
    tags: ["Bakey", "Spiced"],
  },
  {
    name: "Fall Harvest 16 Oz Candle",
    image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=600&q=80",
    label: "Best-Seller",
    rating: 5,
    reviews: 98,
    price: 38,
    discount: null,
    desc: "Buy One, Get One 50% Off",
    tags: ["Fruity", "Spiced"],
  },
  {
    name: "Fall Harvest Bundle",
    image: "https://images.unsplash.com/photo-1607838660853-a2cf34eec5b9?auto=format&fit=crop&w=400&q=80",
    label: "Ships Free",
    rating: 4,
    reviews: 98,
    price: 72,
    discount: 76,
    desc: "Buy One, Get One 50% Off",
    tags: ["Fruity", "Spiced"],
  },
  {
    name: "Autumn Woods 16 Oz Candle",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
    label: null,
    rating: 5,
    reviews: 54,
    price: 38,
    discount: null,
    desc: "Buy One, Get One 50% Off",
    tags: ["Earthy", "Woody"],
  },
  {
    name: "Autumn Woods Bundle",
    image: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80",
    label: "Ships Free",
    rating: 4,
    reviews: 54,
    price: 72,
    discount: 76,
    desc: "Buy One, Get One 50% Off",
    tags: ["Earthy", "Woody"],
  },
  {
    name: "Pumpkin Bread 16 Oz Candle",
    image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80",
    label: "Best-Seller",
    rating: 5,
    reviews: 77,
    price: 38,
    discount: null,
    desc: "Buy One, Get One 50% Off",
    tags: ["Bakey", "Sweet"],
  },
  {
    name: "Pumpkin Bread Bundle",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
    label: "Ships Free",
    rating: 4,
    reviews: 77,
    price: 72,
    discount: 76,
    desc: "Buy One, Get One 50% Off",
    tags: ["Bakey", "Sweet"],
  },
];



const testimonials = [
  {
    name: "Bobbie",
    text: "Okay first off these candles are amazing! I love how big they are, the packaging is amazing, and best of all they burn well & smell GREAT!",
    rating: 5,
  },
  {
    name: "Jane H.",
    text: "I have purchased several different scents they all make my house in a good way.",
    rating: 5,
  },
  {
    name: "Anonymous",
    text: "Brand new customer. Very happy with the process. Everything went smoothly and your candles burn so clean. I will be ordering more for myself and as gifts!",
    rating: 5,
  },
];

export default function Home() {
  const autoplay = useRef(Autoplay({ delay: 2000 }));

  return (
    <div className="bg-[#f8f5f2] min-h-screen font-serif w-full">
      {/* Header Navigation */}
      <header className="sticky top-0 z-100 bg-[#f8f5f2] px-6 py-4 flex items-center justify-between border-b border-[#e5ded7]">
        <div className="flex items-center gap-4">
          <button className="p-2 rounded hover:bg-[#e5ded7]">
            <IconSearch size={20} color="#7b4a36" />
          </button>
        </div>
        <div className="flex-1 flex flex-col items-center">
          <span className="font-serif text-lg tracking-widest text-[#7b4a36] font-semibold">FLOURISH BY NAD</span>
          <span className="font-serif text-xs tracking-widest text-[#7b4a36]">Scented Candle with Style</span>
          <nav className="flex gap-6 mt-3 text-sm text-[#7b4a36] flex-wrap justify-center">
            <a className="hover:underline cursor-pointer" href="#collection">Shop By Collection</a>
            <a className="hover:underline cursor-pointer" href="#fragrance">Shop By Fragrance</a>
            <a className="hover:underline cursor-pointer" href="#specifications">Specifications</a>
            <a className="hover:underline cursor-pointer" href="#testimonials">Testimonials</a>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 rounded hover:bg-[#e5ded7]">
            <IconUser size={20} color="#7b4a36" />
          </button>
          <button className="p-2 rounded hover:bg-[#e5ded7]">
            <IconShoppingBag size={20} color="#7b4a36" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative w-full h-[420px] md:h-[620px] t-[100px] flex items-center justify-center overflow-hidden">
        <img
          src="/candle-open.png"
          alt="Hero Candle"
          className="absolute inset-0 w-full h-full object-cover object-center z-0"
        />
        <div className="absolute inset-0 bg-[#7b4a36]/60 z-10" />
        <div className="relative z-20 flex flex-col items-center justify-center text-center text-white px-4">
          <span className="uppercase tracking-widest text-xs mb-2">STOCK UP & SAVE BIG:</span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">Buy One, Get One 50% Off</h1>
          <Button size="md" radius="md" color="#fff" className="bg-white text-[#7b4a36] font-semibold px-8 py-2 shadow hover:bg-[#e5ded7]">SHOP THE SALE</Button>
        </div>
      </section>

      {/* Section berikutnya (produk, testimoni, dsb) bisa dilanjutkan di bawah ini */}

      {/* Shop by Collection Section */}
      <section id="collection" className="bg-[#fcf8f4] py-16">
        <h2 className="text-center text-[#7b4a36] text-lg tracking-widest mb-10 font-light uppercase">Shop by Collection</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-4">
          <div className="relative group rounded overflow-hidden shadow hover:shadow-lg transition">
            <img src="/close-bouquet.jpeg" alt="Bouquet" className="w-full h-56 object-cover group-hover:scale-105 transition" />
            <span className="absolute left-0 bottom-0 p-4 text-white text-lg font-light bg-gradient-to-t from-black/60 to-transparent w-full">Bouquet</span>
          </div>
          <div className="relative group rounded overflow-hidden shadow hover:shadow-lg transition">
            <img src="/mini.jpeg" alt="Mini" className="w-full h-56 object-cover group-hover:scale-105 transition" />
            <span className="absolute left-0 bottom-0 p-4 text-white text-lg font-light bg-gradient-to-t from-black/60 to-transparent w-full">Mini</span>
          </div>
          <div className="relative group rounded overflow-hidden shadow hover:shadow-lg transition">
            <img src="/matcha-cloud.jpeg" alt="Dessert" className="w-full h-56 object-cover group-hover:scale-105 transition" />
            <span className="absolute left-0 bottom-0 p-4 text-white text-lg font-light bg-gradient-to-t from-black/60 to-transparent w-full">Dessert</span>
          </div>
          <div className="relative group rounded overflow-hidden shadow hover:shadow-lg transition">
            <img src="/bloom-box.jpeg" alt="Bloom Box" className="w-full h-56 object-cover group-hover:scale-105 transition" />
            <span className="absolute left-0 bottom-0 p-4 text-white text-lg font-light bg-gradient-to-t from-black/60 to-transparent w-full">Bloom Box</span>
          </div>
        </div>
      </section>



      {/* Hero Promo Section (setelah Shop by Collection) */}
      <section className="relative w-full h-[340px] md:h-[520px] flex items-center justify-center overflow-hidden mb-16">
        <img
          src="https://images.pexels.com/photos/4457107/pexels-photo-4457107.jpeg"
          alt="Promo Candle"
          className="absolute inset-0 w-full h-full object-cover object-center z-0"
        />
        <div className="absolute inset-0 bg-black/40 z-10" />
        <div className="relative z-20 flex flex-col items-start justify-center text-left text-white px-8 max-w-2xl">
          <span className="bg-yellow-900 text-yellow-200 text-xs font-semibold px-3 py-1 rounded mb-3 tracking-widest">NEW</span>
          <h2 className="text-2xl md:text-4xl font-serif font-bold mb-3 leading-tight">Meet Coffee and Fresh Coconut</h2>
          <p className="mb-3 text-base md:text-lg">Snag them both with <span className="font-bold">Buy One, Get One <span className="underline">50% Off</span></span> while supplies last</p>
          <Button size="md" radius="md" color="#fff" className="bg-white text-[#7b4a36] font-semibold px-8 py-2 shadow hover:bg-[#e5ded7] mt-2">SHOP NEW</Button>
        </div>
      </section>

      {/* Fall Favorites Section */}
      <section className="bg-[#fcf8f4] py-16">
        <h2 className="text-center text-[#7b4a36] text-2xl md:text-3xl font-light mb-2 tracking-wide">Stock up on Fall favorites</h2>
        <div className="flex justify-center mb-8">
          <Button variant="outline" color="dark" radius="md" className="px-8 py-2 text-[#7b4a36] font-light tracking-widest">SHOP ALL</Button>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-4">
          {fallFavorites.map((prod, idx) => (
            <div key={prod.name} className="bg-white rounded-lg shadow hover:shadow-lg transition flex flex-col">
              <div className="relative">
                <img src={prod.image} alt={prod.name} className="w-full h-56 object-cover rounded-t-lg" />
                {prod.label && (
                  <span className="absolute top-3 left-3 bg-white/90 text-xs text-[#7b4a36] font-semibold px-3 py-1 rounded shadow">{prod.label}</span>
                )}
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <div className="text-[#7b4a36] text-base font-medium mb-1">{prod.name}</div>
                <div className="flex items-center gap-1 mb-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className={i < prod.rating ? "text-yellow-500" : "text-[#7b4a36]/30"}>★</span>
                  ))}
                  <span className="text-xs text-[#7b4a36]/60 ml-1">({prod.reviews})</span>
                </div>
                <div className="mb-1">
                  {prod.discount ? (
                    <>
                      <span className="text-[#c0392b] font-bold mr-2 text-lg">${prod.price}.00</span>
                      <span className="text-[#7b4a36]/40 line-through mr-2">${prod.discount}.00</span>
                    </>
                  ) : (
                    <span className="text-[#7b4a36] font-bold text-lg">${prod.price}.00</span>
                  )}
                </div>
                <div className="text-xs italic text-[#7b4a36]/80 mb-2">{prod.desc}</div>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {prod.tags.map((tag) => (
                    <span key={tag} className="border border-[#7b4a36]/30 rounded px-2 py-1 text-xs text-[#7b4a36] bg-[#7b4a36]/5">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Free Shipping Promo Section */}
      <section className="w-full bg-[#a8834b] relative flex flex-col items-center justify-center py-16 mb-16 overflow-hidden">
        {/* Pattern background, pakai SVG inline agar tetap open source */}
        {/* Motif SVG kiri */}
        <svg className="absolute left-0 top-0 h-full w-1/4 object-cover z-0" viewBox="0 0 360 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <pattern id="dots-left" patternUnits="userSpaceOnUse" width="24" height="24">
            <circle cx="12" cy="12" r="3" fill="#f8f5f2" />
          </pattern>
          <rect width="360" height="400" fill="url(#dots-left)" />
        </svg>
        {/* Motif SVG kanan */}
        <svg className="absolute right-0 top-0 h-full w-1/4 object-cover z-0" viewBox="0 0 360 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <pattern id="dots-right" patternUnits="userSpaceOnUse" width="24" height="24">
            <circle cx="12" cy="12" r="3" fill="#f8f5f2" />
          </pattern>
          <rect width="360" height="400" fill="url(#dots-right)" />
        </svg>
        <div className="relative z-10 flex flex-col items-center justify-center text-center">
          <h2 className="text-white text-3xl md:text-4xl font-serif font-light mb-4">Free Shipping <span className="italic">Awaits</span></h2>
          <p className="text-white/90 mb-6">Sign up for email and text and enjoy <span className="font-semibold">FREE shipping</span> on your next order</p>
          <Button size="md" radius="md" color="#fff" className="bg-white text-[#a8834b] font-semibold px-8 py-2 shadow hover:bg-[#f8f5f2]">SUBSCRIBE NOW</Button>
        </div>
      </section>

      {/* Shop by Fragrance Section */}
      <section id="fragrance" className="bg-[#fcf8f4] py-16">
        <h2 className="text-center text-[#7b4a36] text-xl md:text-2xl font-light mb-10 tracking-widest uppercase">Shop by Fragrance</h2>
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-4">
          {/* Mock fragrance products */}
          <div className="flex flex-col items-center">
            <div className="w-48 h-48 rounded-full overflow-hidden mb-4 border-4 border-[#e5ded7] bg-white flex items-center justify-center">
              <img src="https://images.pexels.com/photos/530651/pexels-photo-530651.jpeg" alt="Floral Garden" className="object-cover w-full h-full" />
            </div>
            <span className="text-[#7b4a36] text-base font-serif mt-2">Floral Garden</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-48 h-48 rounded-full overflow-hidden mb-4 border-4 border-[#e5ded7] bg-white flex items-center justify-center">
              <img src="https://images.pexels.com/photos/15387681/pexels-photo-15387681.jpeg" alt="Sandalwood" className="object-cover w-full h-full" />
            </div>
            <span className="text-[#7b4a36] text-base font-serif mt-2">Sandalwood</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-48 h-48 rounded-full overflow-hidden mb-4 border-4 border-[#e5ded7] bg-white flex items-center justify-center">
              <img src="https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg" alt="Coffee" className="object-cover w-full h-full" />
            </div>
            <span className="text-[#7b4a36] text-base font-serif mt-2">Coffee</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-48 h-48 rounded-full overflow-hidden mb-4 border-4 border-[#e5ded7] bg-white flex items-center justify-center">
              <img src="https://images.pexels.com/photos/2961958/pexels-photo-2961958.jpeg" alt="Waffles" className="object-cover w-full h-full" />
            </div>
            <span className="text-[#7b4a36] text-base font-serif mt-2">Waffles</span>
          </div>
        </div>
      </section>

      {/* Cozy Scents Hero Section */}
      <section id="specifications" className="relative w-full min-h-[420px] flex items-center justify-center overflow-hidden bg-black">
        <img
          src="/room.png"
          alt="Cozy Candle Background"
          className="absolute inset-0 w-full h-full object-cover object-bottom z-0 opacity-60"
        />
        <div className="relative z-10 flex flex-col items-center justify-center text-center w-full px-4 py-24">
          <h2 className="text-white text-3xl md:text-5xl font-serif font-light mb-6">Cozy Scents, Crafted with Care</h2>
          <p className="text-white text-base md:text-lg max-w-2xl mb-8 font-light">
            Everything we do is to bring comfort to the most important space—a home. We are committed<br />
            to our community in Greater Lafayette, IN and beyond, to making soy candles you’ll love, and<br />
            to blessing homes by bringing peace to candle friends.
          </p>
          <Button size="md" radius="md" color="#fff" className="bg-white text-[#7b4a36] font-semibold px-8 py-2 shadow hover:bg-[#e5ded7]">LEARN MORE</Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-[#fcf8f4] py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 px-6">
          {/* Made with Soy Wax */}
          <div className="flex flex-col items-center text-center">
            <IconLeaf size={48} stroke={1.2} className="mb-4 text-[#7b4a36]" />
            <h3 className="text-lg font-serif font-light mb-2 text-[#7b4a36]">Made with Soy Wax</h3>
            <p className="text-[#7b4a36] text-sm font-light">Expertly crafted with paraffin-free soy wax made from domestically grown</p>
          </div>
          {/* Paraben Free */}
          <div className="flex flex-col items-center text-center">
            <IconFlask size={48} stroke={1.2} className="mb-4 text-[#7b4a36]" />
            <h3 className="text-lg font-serif font-light mb-2 text-[#7b4a36]">Paraben Free</h3>
            <p className="text-[#7b4a36] text-sm font-light">Sulfate free, paraben free, dye free, and cruelty free.</p>
          </div>
          {/* Premium Fragrances */}
          <div className="flex flex-col items-center text-center">
            <IconBottle size={48} stroke={1.2} className="mb-4 text-[#7b4a36]" />
            <h3 className="text-lg font-serif font-light mb-2 text-[#7b4a36]">Premium Fragrances</h3>
            <p className="text-[#7b4a36] text-sm font-light">Classic, nostalgic scents hand-picked by thousands of candle testers across the country.</p>
          </div>
          {/* 100% Cotton Wicks */}
          <div className="flex flex-col items-center text-center">
            <IconCandle size={48} stroke={1.2} className="mb-4 text-[#7b4a36]" />
            <h3 className="text-lg font-serif font-light mb-2 text-[#7b4a36]">100% Cotton Wicks</h3>
            <p className="text-[#7b4a36] text-sm font-light">Made to ensure a clean, even burn for up to 60 hours per candle.</p>
          </div>
        </div>
      </section>

      {/* Testimoni Section - Carousel */}
      <section id="testimonials" className="relative bg-[#d3d7ce] py-24 px-2 overflow-hidden">
        {/* Wave top */}
        <svg className="absolute top-0 left-0 w-full h-16 text-[#fcf8f4]" viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path fill="currentColor" d="M0,32L60,37.3C120,43,240,53,360,58.7C480,64,600,64,720,58.7C840,53,960,43,1080,42.7C1200,43,1320,53,1380,58.7L1440,64V0H1380C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0H0Z" />
        </svg>
        {/* Wave bottom */}
        <svg className="absolute bottom-0 left-0 w-full h-16 text-[#fcf8f4]" viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path fill="currentColor" d="M0,32L60,37.3C120,43,240,53,360,58.7C480,64,600,64,720,58.7C840,53,960,43,1080,42.7C1200,43,1320,53,1380,58.7L1440,64V80H1380C1320,80,1200,80,1080,80C960,80,840,80,720,80C600,80,480,80,360,80C240,80,120,80,60,80H0Z" />
        </svg>
        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center justify-center">
          <div className="text-center mb-2 text-[#7b4a36] tracking-widest text-sm uppercase font-light">WHAT CANDLE FRIENDS ARE SAYING...</div>
          <div className="text-center mb-8 text-[#7b4a36] text-base font-light">Spoiler: They’re <span className="italic">very</span> into these candles.</div>
          <Carousel
            slideSize="100%"
            withIndicators
            withControls
            slideGap="md"
            className="w-full"
            height={260}
            controlSize={36}
            nextControlIcon={<IconChevronRight size={24} />}
            previousControlIcon={<IconChevronLeft size={24} />}
            plugins={[autoplay.current]}
            onMouseEnter={autoplay.current.stop}
            onMouseLeave={() => autoplay.current.play()}
            emblaOptions={{
              loop: true,
              dragFree: false,
              align: 'start'
            }}
            styles={{
              indicator: {
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: '#b0b5a3',
                opacity: 0.5,
                margin: '0 6px',
                transition: 'background 0.2s, opacity 0.2s',
              },
              control: {
                background: 'transparent',
                color: '#7b7b6e',
                border: 'none',
                boxShadow: 'none',
                '&:hover': { background: '#e5ded7' },
              },
            }}
            classNames={{
              indicator: 'carousel-indicator',
            }}
          >
            {testimonials.map((t, idx) => (
              <Carousel.Slide key={idx}>
                <div className="flex flex-col items-center justify-center h-[220px] px-2 md:px-12 text-center">
                  <div className="flex justify-center mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <IconStar key={i} size={22} className="text-[#7b4a36] mx-0.5" fill="#7b4a36" />
                    ))}
                  </div>
                  <blockquote className="text-2xl md:text-3xl font-serif text-[#7b4a36] mb-6 font-light leading-snug">“{t.text}”</blockquote>
                  <div className="text-[#7b4a36] text-base mt-2">— {t.name}</div>
                </div>
              </Carousel.Slide>
            ))}
          </Carousel>
        </div>
      </section>

      {/* Instagram Gallery Section */}
      <section className="bg-[#fcf8f4] py-10">
        <h2 className="text-center text-2xl font-serif font-light mb-6 text-[#7b4a36]">We love a cozy moment.</h2>
        <div className="text-center mb-8 text-base font-light text-[#7b4a36]">
          Tag us <span className="font-semibold">@flourish.bynad</span>
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-6 gap-3 px-2">
          {[
            "/matcha-cloud.jpeg",
            "/grab-bouquet-white.jpeg",
            "/mini.jpeg",
            "/close-bouquet.jpeg",
            "/bloom-box.jpeg",
            "/grab-bouquet.jpeg",
          ].map((img, i) => (
            <div key={i} className="aspect-square overflow-hidden rounded-md">
              <img src={img} alt="Candle gallery" className="w-full h-full object-cover transition hover:scale-105" />
            </div>
          ))}
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-[#f6f4f1] pt-16 pb-8 mt-0 border-t border-[#ece8e2] text-[#7b4a36]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-start md:justify-between gap-12 px-4">
          {/* Newsletter box */}
          <div className="bg-white rounded shadow p-8 max-w-xs w-full mb-8 md:mb-0">
            <h3 className="text-2xl font-serif font-light mb-2 text-[#7b4a36]">Let&apos;s Stay in Touch</h3>
            <p className="mb-4 text-[#7b4a36] text-base">Subscribe to email &amp; text and get FREE shipping on your first order!</p>
            <Button className="bg-[#222] text-white px-6 py-2 rounded font-serif tracking-widest text-sm" radius="md">SUBSCRIBE NOW</Button>
          </div>
          {/* Footer links */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="font-serif text-lg mb-3 text-[#7b4a36]">About</h4>
              <ul className="space-y-2 text-[#7b4a36] text-base">
                <li>About Us</li>
                <li>Blog</li>
                <li>Our Mission</li>
                <li>Our Candles</li>
                <li>Fragrance Library</li>
                <li>Become an Affiliate</li>
                <li>Careers</li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif text-lg mb-3 text-[#7b4a36]">Support</h4>
              <ul className="space-y-2 text-[#7b4a36] text-base">
                <li>Manage Subscription</li>
                <li>FAQ</li>
                <li>Shipping</li>
                <li>Prayer Request</li>
                <li>Wholesale</li>
                <li>Contact Us</li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif text-lg mb-3 text-[#7b4a36]">Shop</h4>
              <ul className="space-y-2 text-[#7b4a36] text-base">
                <li>Best-Sellers</li>
                <li>New Arrivals</li>
                <li>Accessories</li>
                <li>Shop All</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-12 px-4 border-t border-[#ece8e2] pt-6 flex flex-col md:flex-row items-center justify-between text-[#7b4a36]/60 text-sm">
          <div>© 2025, Flourish by Nad</div>
          <div className="flex gap-6 mt-2 md:mt-0">
            <span>Refund policy</span>
            <span>Privacy policy</span>
            <span>Terms of service</span>
            <span>Shipping policy</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
