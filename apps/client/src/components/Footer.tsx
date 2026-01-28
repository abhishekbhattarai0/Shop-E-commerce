import Image from "next/image"
import Link from "next/link"



const Footer = () => {
  return (
    <div className="flex flex-col items-center gap-8 md:gap-0 md:justify-between mt-16 p-8 bg-gray-800 rounded-lg md:flex-row md:items-start" >
     <div className="flex flex-col items-center gap-4 md:items-start">
        <Link href="/" className="flex items-center" >
        <Image src="/logo.png" alt="Logo" width={36} height={36} />
        <span className=" hidden md:block text-md font-medium tracking-wider  text-white " >Trend Ashish</span>
        </Link>
        <p className="text-sm text-gray-400">2026 TrendAshish</p>
        <p className="text-sm text-gray-400">All rights reserved</p>
     </div>
     <div className="flex flex-col items-center gap-4 text-sm text-gray-400 md:items-start">
        <p className=" text-amber-50">Links</p>
       <Link href="/" >Homepage</Link>
       <Link href="/" >Contact</Link> 
       <Link href="/" >Terms of Service</Link> 
       <Link href="/" >Privacy Policy</Link> 
     </div>
      <div className="flex flex-col items-center gap-4 text-sm text-gray-400 md:items-start">
        <p className=" text-amber-50">Links</p>
       <Link href="/" >All Products</Link>
       <Link href="/" >New Arrivals</Link> 
       <Link href="/" >Best Services</Link> 
       <Link href="/" >Sale</Link> 
     </div>
     <div className="flex flex-col items-center gap-4 text-sm text-gray-400 md:items-start">
        <p className=" text-amber-50">Links</p>
       <Link href="/" >About</Link>
       <Link href="/" >Contact</Link> 
       <Link href="/" >Blog</Link> 
       <Link href="/" >Affiliate Program</Link> 
     </div>
    </div>
  )
}

export default Footer
