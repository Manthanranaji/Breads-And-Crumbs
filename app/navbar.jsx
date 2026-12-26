import Image from "next/image";

export default function NavBar() {
  return (
    <div className="fixed z-50 w-full">
      <div className="h-20 flex justify-between items-center transition-all duration-500 backdrop-blur-sm px-2 md:px-12 py-3 text-sm tracking-widest text-[#B5A898]">
        
        <Image
            src={"/log.png"}
            width={56}
            height={56}
            
        />

        <a 
        href="#fav"
        className="text-[#FFFFFF]/80 uppercase font-inter text-xs tracking-widest px-4">
            Our Favourites
        </a>

      </div>
    </div>
  );
}