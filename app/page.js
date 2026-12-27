"use client"

import NavBar from "./navbar"
import Image from "next/image"
import { useRef, useState, useEffect} from 'react'

const cards = [
  {
    name: "Iced Hazelnut Latte",
    descr: "A treat you'd love. Not bitter, not sweet, perfectly balanced.",
    price: "220",
    image: "/latte.jpg",
    signature: true,
  },
  {
    name: "Butter Croissant",
    descr: "Buttery layers, made to share with your bestie.",
    price: "140",
    image: "/croissant.jpg",
    best: true,
  },
  {
    name: "Veg Grilled Sandwich",
    descr: "Crispy enough to break your teeth.",
    price: "190",
    image: "",
    best: false,
    signature: false,
  },
  {
    name: "Peri Peri Fries",
    descr: "Crunchy and spicy, you will spit fire.",
    price: "160",
    image: "",
    best: false,
    signature: false,
  },
  {
    name: "Classic Cold Coffee",
    descr: "The nostalgia coffee, feels like a dessert.",
    price: "180",
    image: "",
    best: false,
    signature: false,
  },
  {
    name: "Cafe Latte",
    descr: "Give her a heart on latte.",
    price: "170",
    image: "",
    best: false,
    signature: false,
  },
  {
    name: "Cappucino",
    descr: "Even your beardless friend can have a moustache (of foam)",
    price: "160",
    image: "",
    best: false,
    signature: false,
  },
]

const WHATSAPP_NUMBER = "919876634626" // e.g. "919999999999", no + or spaces

function Card({ name, descr, image, price, signature, best }) {
  const ref = useRef(null)
  const [flipped, setFlipped] = useState(false)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setFlipped(true)
      },
      { threshold: 0.7 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const orderMessage = `Hi, I'd like to order ${name}.`
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderMessage)}`

  return (
    <div ref={ref} className="card-flip w-full max-w-sm mx-auto">
      <div className={`card-inner ${flipped ? 'flipped' : ''}`}>
        <div className="card-front bg-white/5 backdrop-blur-[2px] shadow-[inset_1px_1px_1px_rgba(255,255,255,0.6),inset_-1px_-1px_1px_rgba(255,255,255,0.3),0_8px_24px_rgba(0,0,0,0.2)] border border-white/30 shadow-xl rounded-3xl flex items-center justify-center">
          <span className="font-fraunces text-[#5B1212]/20 tracking-widest text-sm">
            
          </span>
        </div>

        <div onClick={() => image && setRevealed(!revealed)} className={`card-back group aspect-square overflow-hidden relative ${
    image
      ? "bg-white/5 backdrop-blur-[2px]"
      : "bg-[#E8D9B5]"
  } shadow-[inset_1px_1px_1px_rgba(255,255,255,0.6),inset_-1px_-1px_1px_rgba(255,255,255,0.3),0_8px_24px_rgba(0,0,0,0.2)] border border-white/30 shadow-xl rounded-3xl p-6 flex justify-between items-center md:grid md:grid-cols-[1fr_1.5fr] md:gap-8 gap-4`}
>
          {signature && (
            <span className="absolute z-20 top-3 right-3 bg-[#C9A45C] text-[#F4E8D3] text-[10px] tracking-widest uppercase font-albert-sans px-2 py-1 rounded-full">
              Signature
            </span>
          )}
          {best && (
            <span className="absolute z-20 top-3 right-3 bg-[#C9A45C] text-[#F4E8D3] text-[10px] tracking-widest uppercase font-albert-sans px-2 py-1 rounded-full">
              Bestseller
            </span>
          )}
        
        <div className={`absolute inset-0 p-6 justify-center pr-[30%] flex flex-col z-10 bg-black/15 border border-white/30 rounded-3xl backdrop-blur-[2px] shadow-[inset_1px_1px_1px_rgba(255,255,255,0.6),inset_-1px_-1px_1px_rgba(255,255,255,0.3),0_8px_24px_rgba(0,0,0,0.2)] transition-[opacity,background-color,backdrop-filter,border-color,box-shadow] duration-500 ease-in-out ${revealed ? "!bg-transparent !backdrop-blur-none !shadow-none !border-transparent" : ""}`}>
            <h3 className={`transition-opacity duration-700 ${
  revealed ? "opacity-0" : "opacity-100"
} text-2xl md:text-3xl font-fraunces font-semibold ${
  image ? "text-[#FAF3DC]" : "text-[#5E6B3A]"
}`}>
              {name}
            </h3>

            <span className={`transition-opacity duration-700 ${revealed ? "opacity-0" : "opacity-100"} text-lg image ? "text-[#F0D58C]" : "text-[#9A7435]" font-inter tracking-wider text-[#F0D58C] font-semibold`}>
              {price}
            </span>

            <p className={`transition-opacity duration-700 ${revealed ? "opacity-0" : "opacity-100"} text-xs image ? "text-[#FAF3DC]/90" : "text-[#5E6B3A]/90" md:text-sm font-inter font-light tracking-wide text-[#FAF3DC]/90`}>
              {descr}
            </p>

            <a
              onClick={(e) => e.stopPropagation()}
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 border border-white/30 backdrop-blur-[2px] shadow-[inset_1px_1px_1px_rgba(255,255,255,0.6),inset_-1px_-1px_1px_rgba(255,255,255,0.3),0_8px_24px_rgba(0,0,0,0.2)] shadow-lg rounded-xl bg-white/5 hover:bg-white/10 text-[#FAFAFA] font-inter text-xs md:text-sm tracking-wide px-4 py-2 w-fit transition-colors"
            >
              Order on WhatsApp
            </a>
          </div>
        {image &&(
          <div className="w-full md:h-64">
            <img
              src={image}
              alt={name}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        )}
        </div>
      </div>

      
    </div>
  )
}

export default function Home(){
  return(
    <div className="w-full min-h-screen bg-[#5E6B3A]">
      <NavBar/>
      <section className="flex flex-col w-full min-h-screen mt-40 px-6">
        <h1 className="opacity-0 animate-fade-left text-[#FAF3DC] font-fraunces text-7xl">Breads<span className="opacity-0 animate-fade-up [animation-delay:800ms] -mt-1 block text-5xl text-center">&</span><span className="opacity-0 animate-fade-right [animation-delay:400ms] -mt-3 block text-right">Crumbs</span></h1>
        <p className="opacity-0 animate-fade-up [animation-delay:1200ms] text-center mt-4 font-inter text-[#E8D9B5] tracking-wider text-sm">Stop the world, have a coffee.</p>
      
        <a className="opacity-0 animate-fade-up [animation-delay:1500ms] mx-auto mt-6 font-frauces text-[#FAF3DC] bg-white/5 backdrop-blur-[2px] shadow-[inset_1px_1px_1px_rgba(255,255,255,0.6),inset_-1px_-1px_1px_rgba(255,255,255,0.3),0_8px_24px_rgba(0,0,0,0.2)] py-2 px-6 font-lg rounded-xl shadow-lg border border-white/30 font-inter font-light tracking-wider w-fit text-"
          href="https://wa.me/919876634626"
          rel="noreferrer noopener"
        >
          Contact
        </a>
      </section>
      
      <div className="opacity-0 animate-fade-up [animation-delay:1800ms] flex items-center gap-4 px-4 -mt-80">
  <div className="flex-1 h-px bg-[#E7D7B8]" />

  <h2 className="text-[#FAF3DC] tracking-wider font-inter text-sm whitespace-nowrap">
    Our Favourites
  </h2>

  <div className="flex-1 h-px bg-[#E7D7B8]" />
</div>

<section
  id="fav"
  className="w-full px-4 py-16"
>
  <div className="flex flex-col gap-8">
    {cards.map((card) => (
      <Card key={card.name} {...card} />
    ))}
  </div>
</section>

<footer id="cont" className="bg-[#C9A45C] mt-44 py-12 px-6 text-center text-[#F4E8D3]">
  <p className="font-fraunces font-semibold mb-1 text-2xl text-[#F4E8D3] tracking-wider">
    Breads & Crumbs
  </p>
  <p className="text-[9px] text-[#E7D7B8] font-albert-sans tracking-widest mb-8">
    HANDMADE · BAKED FRESH
  </p>

  <div className="max-w-sm mx-auto mb-8 space-y-3 text-left">
    <div className="border-t border-[#F4E8D3]/20 pt-3">
      <p className="text-xs font-inter font-semibold tracking-wide text-[#F4E8D3]">
        Cafe timings: 10am – 11pm
      </p>
    </div>

    <div className="border-t border-[#F4E8D3]/20 pt-3">
      <p className="text-[11px] font-inter text-[#E7D7B8] mt-1">
        All prices above are in rupees
      </p>
    </div>

    <div className="border-t border-[#F4E8D3]/20 pt-3">
      <p className="text-xs font-inter font-semibold tracking-wide text-[#F4E8D3]">
        GST and Taxes extra
      </p>
    </div>
  </div>

  <div className="flex justify-center gap-6 text-[#F4E8D3] mb-6 font-albert-sans text-sm tracking-widest">
    <a href="https://instagram.com/manthan.webdev" target="_blank" rel="noopener noreferrer" className="hover:text-[#E7D7B8] transition-colors">
      Instagram
    </a>
    <a href="https://wa.me/919876634626" target="_blank" rel="noopener noreferrer" className="hover:text-[#E7D7B8] transition-colors">
      WhatsApp
    </a>
  </div>

  <p className="font-albert-sans text-[10px] tracking-widest text-[#F4E8D3]/60">
    © breads & crumbs · {new Date().getFullYear()}
  </p>
</footer>
    </div>
  )
}