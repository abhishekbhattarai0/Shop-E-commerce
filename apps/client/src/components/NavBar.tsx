import Image from "next/image"
import Link from "next/link"
import SearchBar from "./SearchBar"
import { Bell, Home  } from "lucide-react"
import ShoppingCartIcon from "./ShoppingCartIcon"
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs"
import ProfileButton from "./ProfileButton"


const NavBar = () => {
  return (
      <nav className="-full flex items-center justify-between border-b border-gray-200 pb-2">
        {/* LEFT SIDE */}
        <Link href="/" className="flex items-center" >
        <Image src="/logo.png" alt="Logo" width={36} height={36} className="h-6 w-6 md:h-9 md:w-9"/>
        <span className=" hidden md:block text-md font-medium tracking-wider" >Trend Ashish</span>
        </Link>
        {/* RIGHT SIDE */}
        <div className="flex items-center gap-6 ">
            <SearchBar />
            <Link href="/">
            < Home className="w-4 h-4 text-gray-600" />
            </Link>
            <Bell  className="w-4 h-4 text-gray-600"  />
            <ShoppingCartIcon />
          
           <SignedOut>
              <SignInButton />
          
            </SignedOut>
            <SignedIn>
              <ProfileButton />
            </SignedIn>
           
            


        </div>
    </nav>
    
)
}

export default NavBar
