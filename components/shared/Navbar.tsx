"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavItem = { href: string; label: string };

export default function Navbar({ items }: { items: NavItem[]}){
  const pathname = usePathname()

  return(
    <aside className = "app-nav">
      <nav className = "flex flex-col justify-start">
        <Link href={"/"} className="w-full text-3xl font-bold px-2 py-7">
          Recruitr
        </Link>
        {items.map((item) => {
          const isActive = (pathname.includes(item.href) && item.href.length > 1) || pathname == item.href;

          return(
            <div key={item.href} className={`text-xl font-medium px-2 py-7 ${isActive && 'text-blue-600'}`}>
              <Link href={item.href}>
              {item.label}
              </Link>
            </div>
          )
        })}
      </nav>
    </aside>
  )
}