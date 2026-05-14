"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "Dashboard" },
  { href: "/analytics", label: "Analytics" },
  { href: "/robots", label: "ROV Fleet" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-GB", { hour12: false })
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#050d1a]/80 backdrop-blur-xl border-b border-white/10 flex items-center px-6">
      <div className="flex items-center gap-2 mr-8">
        <span className="text-2xl">🌊</span>
        <span className="font-heading font-bold text-cyan text-xl tracking-tight">
          AquaSense
        </span>
      </div>

      <div className="flex items-center gap-6 flex-1">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`font-heading text-sm font-semibold transition-colors ${
                isActive
                  ? "text-cyan border-b-2 border-cyan pb-1"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="w-2 h-2 bg-emerald rounded-full pulse-dot" />
          <div className="absolute inset-0 w-2 h-2 bg-emerald rounded-full pulse-ring" />
        </div>
        <span className="text-xs text-emerald font-mono tracking-wider">
          LIVE FEED
        </span>
        <span className="text-sm text-gray-400 font-mono ml-2 min-w-[70px]">
          {time}
        </span>
      </div>
    </nav>
  );
}
