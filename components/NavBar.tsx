"use client";
import Link from "next/link";
import Image from "next/image";
import { menuConfig } from "@/menuConfig";
import MegaMenu from "./MegaMenu";

export default function NavBar() {
  return (
    <header className="w-full sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="container h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image src="/logo.png" alt="ADUST" width={36} height={36} className="rounded-full" />
          <Link href="/" className="font-bold text-adust-blue">ADUST</Link>
        </div>
        <nav aria-label="Primary" className="hidden md:flex gap-6 text-sm">
          {menuConfig.primary.map((item) => (
            item.children
              ? <MegaMenu key={item.label} item={item} />
              : <Link key={item.label} href={item.href || '#'} className="py-2 hover:underline">{item.label}</Link>
          ))}
        </nav>
      </div>
      <div className="bg-adust-gradient text-white text-xs">
        <div className="container h-9 hidden md:flex items-center justify-between">
          <nav aria-label="Utility" className="flex gap-4">
            {menuConfig.topBar.map((item) => (
              <Link key={item.label} href={item.href || '#'} className="hover:underline">{item.label}</Link>
            ))}
          </nav>
          <Link href="/admission/apply" className="font-medium">Apply Now →</Link>
        </div>
      </div>
    </header>
  );
}
