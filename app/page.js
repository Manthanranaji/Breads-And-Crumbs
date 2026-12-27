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
  
]

const WHATSAPP_NUMBER = "919876634626" // e.g. "919999999999", no + or spaces

function Card({ name, descr, image, price, signature }) {
  const ref = useRef(null)
  const [flipped, setFlipped] = useState(false)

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
        <div className="card-back bg-white/5 backdrop-blur-[2px] shadow-[inset_1px_1px_1px_rgba(255,255,255,0.6),inset_-1px_-1px_1px_rgba(255,255,255,0.3),0_8px_24px_rgba(0,0,0,0.2)] border border-white/30 shadow-xl rounded-3xl flex items-center justify-center">
          <span className="font-fraunces text-[#5B1212]/20 tracking-widest text-sm">
            
          </span>
        </div>

        <div className="card-front relative overflow-hidden aspect-[3/4] rounded-3xl border border-white/30 shadow-xl">
  <Image src={image} alt={name} fill sizes="(max-width: 448px) 100vw, 384px" className="object-cover" />

  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

  {signature && (
    <span className="absolute top-4 right-4 bg-[#C9A45C] text-[#2E1F16] text-[10px] font-inter font-semibold tracking-widest uppercase px-3 py-1 rounded-full">
      Signature
    </span>
  )}

  <div className="absolute inset-x-3 bottom-3 rounded-2xl p-4 bg-white/10 backdrop-blur-[4px] border border-white/30 shadow-[inset_1px_1px_1px_rgba(255,255,255,0.6),inset_-1px_-1px_1px_rgba(255,255,255,0.3),0_8px_24px_rgba(0,0,0,0.2)]">
    <div className="flex justify-between items-baseline gap-3">
      <h3 className="text-xl font-fraunces font-semibold text-[#FAF3DC]">{name}</h3>
      <span className="text-lg font-inter font-semibold text-[#F0D58C]">{price}</span>
    </div>

    <p className="mt-1 text-xs font-inter text-[#FAF3DC]/80">{descr}</p>

    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-3 block w-full text-center rounded-xl py-2.5 bg-white/15 border border-white/30 text-[#FAF3DC] font-inter text-sm tracking-wide"
    >
      Order on WhatsApp
    </a>
  </div>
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
      
        <a className="mx-auto mt-6 font-frauces text-[#FAF3DC] bg-white/5 backdrop-blur-[2px] shadow-[inset_1px_1px_1px_rgba(255,255,255,0.6),inset_-1px_-1px_1px_rgba(255,255,255,0.3),0_8px_24px_rgba(0,0,0,0.2)] py-2 px-6 font-lg rounded-xl shadow-lg border border-white/30 font-inter font-light tracking-wider w-fit text-"
          href="https://wa.me/919876634626"
          rel="noreferrer noopener"
        >
          Contact
        </a>
      </section>
      
      <div className="opacity-0 animate-fade-up [animation-delay:1600ms] flex items-center gap-4 px-4 -mt-80">
  <div className="flex-1 h-px bg-[#E7D7B8]" />

  <h2 className="text-[#FAF3DC] tracking-wider font-inter text-sm whitespace-nowrap">
    Our Favourites
  </h2>

  <div className="flex-1 h-px bg-[#E7D7B8]" />
</div>

<section
  id="fav"
  className="w-full h-fit px-4 py-16 flex flex-col"
>
  <div>
    {cards.map((card) => (
      <Card key={card.name} {...card} />
    ))}
  </div>
</section>

    </div>
  );
}