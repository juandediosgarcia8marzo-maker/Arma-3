"use client"

import { useState } from "react"
import { Search, Users, ImageIcon, MessageCircle } from "lucide-react"
import Link from "next/link"

interface NavigationBarProps {
  currentPage?: "home" | "social" | "contacto"
}

export function NavigationBar({ currentPage = "home" }: NavigationBarProps) {
  const [searchValue, setSearchValue] = useState("")
  const [isFocused, setIsFocused] = useState(false)

  const navItems = [
    { id: "home", label: "GALERIA", icon: <ImageIcon className="w-4 h-4" />, href: "/" },
    { id: "social", label: "SOCIAL", icon: <Users className="w-4 h-4" />, href: "/social" },
    { id: "contacto", label: "CONTACTO", icon: <MessageCircle className="w-4 h-4" />, href: "/contacto" },
  ]

  return (
    <nav className="bg-metal-dark/80 border-b border-border backdrop-blur-sm">
      <div className="px-4 md:px-6 py-3">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          {/* Navigation Links */}
          <div className="flex items-center gap-2">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`
                  relative flex items-center gap-2 px-4 py-2 rounded-sm
                  text-xs tracking-wider uppercase
                  border transition-all duration-200
                  ${currentPage === item.id
                    ? "bg-primary/10 border-primary/50 text-primary phosphor-text shadow-[0_0_10px_rgba(34,197,94,0.15)]"
                    : "bg-panel border-border text-muted-foreground hover:text-primary hover:border-primary/30"
                  }
                `}
              >
                {item.icon}
                <span>{item.label}</span>
                
                {/* Active indicator */}
                {currentPage === item.id && (
                  <div className="absolute -bottom-[13px] left-1/2 -translate-x-1/2 w-8 h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            ))}
          </div>
          
          {/* Search Panel */}
          <div className={`
            relative flex items-center gap-2 
            bg-panel border rounded-sm px-3 py-2
            transition-all duration-200
            ${isFocused ? "border-primary/50 shadow-[0_0_10px_rgba(34,197,94,0.1)]" : "border-border"}
          `}>
            {/* Mini keyboard indicator */}
            <div className="hidden md:flex items-center gap-1 mr-2 opacity-50">
              <div className="w-4 h-4 rounded-sm bg-metal-light/50 border border-border flex items-center justify-center">
                <span className="text-[8px] text-muted-foreground">F</span>
              </div>
              <span className="text-[8px] text-muted-foreground">3</span>
            </div>
            
            <Search className="w-4 h-4 text-muted-foreground" />
            
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="BUSCAR..."
              className="bg-transparent text-xs text-primary placeholder:text-muted-foreground/50 
                         outline-none w-32 md:w-48 tracking-wider uppercase"
            />
            
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-primary/30" />
            <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-primary/30" />
            <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-primary/30" />
            <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-primary/30" />
          </div>
        </div>
      </div>
    </nav>
  )
}
