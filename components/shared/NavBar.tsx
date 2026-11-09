"use client"

import { navItemsShared, navItemsRecruiter, navItemsSearcher } from "@/constants"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function NavBar({userId}: {userId: string}){
  const pathname = usePathname()

  return(
    <nav className="z-10 py-8 px-2 flex justify-between items-center bg-blue-300">
      {navItemsSearcher.map((item) => {
        const isActive = (pathname.includes(item.route) && item.route.length > 1) || pathname == item.route;

        if(item.route === "/profile") item.route = `${item.route}/${userId}`;
        return(
          <div
          key={item.label}
          className= {`px-7 py-2 rounded-lg ${isActive && 'bg-pink-500'}`}
          >
            <Link href={item.route}>
                <Image
                src={item.icon!} alt={item.label}
                width={30} height={30}
                />
            </Link>
          </div>
        )
      })}


    </nav>
  )
}