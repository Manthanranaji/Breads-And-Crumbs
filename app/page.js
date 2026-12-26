"use client"

import NavBar from "./navbar"
import Image from "next/image"
import { useRef, useState, useEffect} from 'react'

const cards = [
  {
    name: "Chicken Pesto with Roasted Pepper Sauce",
    descr: "Grilled chicken with basil pesto and roasted pepper sauce.",
    price: "₹400",
    image: "",
    signature: false,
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
    <div ref={ref} className="card-flip">
      <div className={`card-inner ${flipped ? 'flipped' : ''}`}>
        <div className="card-back bg-white/10 backdrop-blur-xl backdrop-saturate-150 border border-white/20 shadow-xl rounded-3xl flex items-center justify-center">
          <span className="font-fraunces text-[#5B1212]/20 tracking-widest text-sm">
            Breads & Crumbs
          </span>
        </div>

        <div className="card-front relative bg-white/10 backdrop-blur-xl backdrop-saturate-150 border border-white/20 shadow-xl rounded-3xl p-6 flex justify-between items-center md:grid md:grid-cols-[1fr_1.5fr] md:gap-8 gap-4">
          {signature && (
            <span className="absolute top-3 right-3 bg-[#5B1212] text-[#F4E8D3] text-[10px] tracking-widest uppercase font-albert-sans px-2 py-1 rounded-full">
              Signature
            </span>
          )}

          <div className="w-full flex flex-col gap-3">
            <h3 className="text-2xl md:text-3xl font-albert-sans font-semibold text-[#5B1212]">
              {name}
            </h3>

            <span className="text-sm font-albert-sans tracking-wider text-[#582B12]">
              {price}
            </span>

            <p className="text-xs md:text-sm font-albert-sans font-light tracking-wide text-[#5B1212]/70">
              {descr}
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 bg-[#582B12] hover:bg-[#5B1212] text-[#F4E8D3] font-albert-sans text-xs md:text-sm tracking-wide px-4 py-2 rounded-md w-fit transition-colors"
            >
              Order on WhatsApp
            </a>
          </div>

          <div className="w-full md:h-64">
            <img
              src={image}
              
              className="rounded-sm w-full h-full md:object-contain md:rounded-lg object-cover"
            />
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
        <h1 className="text-[#FAF3DC] font-fraunces text-7xl">Breads<span className="-mt-1 block text-5xl text-center">&</span><span className="-mt-3 block text-right">Crumbs</span></h1>
        <p className="text-center mt-4 font-inter text-[#E8D9B5] tracking-wider text-sm">Stop the world, have a coffee.</p>
      </section>
      
      <div className="opacity-0 animate-fade-up [animation-delay:1400ms] flex items-center -mt-80 md:-mt-20 gap-4 px-4 mt-40">
  <div className="flex-1 h-px bg-[#E7D7B8]" />

  <h2 className="text-[#FAF3DC] tracking-wider font-inter text-sm whitespace-nowrap">
    Our Favourites
  </h2>

  <div className="flex-1 h-px bg-[#E7D7B8]" />
</div>

<section id="fav" className="w-full h-fit px-4 py-16 -mt-4 flex flex-col md:mt-20">

<div>
  {cards.map((card) => (
    <Card key={card.name} {...card} />
  ))}
</div>
</section>

    </div>
  );
}