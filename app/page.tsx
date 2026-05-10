"use client"

import { useState, useEffect } from "react"
import { HeaderPanel } from "@/components/tactical/header-panel"
import { NavigationBar } from "@/components/tactical/navigation-bar"
import { MediaGallery } from "@/components/tactical/media-gallery"
import { FooterPanel } from "@/components/tactical/footer-panel"
import { ScanLineOverlay } from "@/components/tactical/scan-line-overlay"

export default function TacticalForum() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Scan line overlay effect */}
      <ScanLineOverlay />
      
      {/* Main content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header Panel */}
        <HeaderPanel />
        
        {/* Navigation Bar */}
        <NavigationBar currentPage="home" />
        
        {/* Main Content Area */}
        <main className="flex-1 p-4 md:p-6 space-y-8">
          
          {/* Sección del Video Táctico */}
          <div className="flex justify-center w-full max-w-4xl mx-auto border border-primary/20 bg-black/40 p-2 rounded-sm shadow-[0_0_15px_rgba(0,255,0,0.1)]">
            <div className="relative w-full aspect-video">
              <iframe
                className="absolute top-0 left-0 w-full h-full rounded-sm"
                src="https://www.youtube.com/embed/Rb_s_ANXUtc"
                title="Tactical Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          <MediaGallery />
        </main>
        
        {/* Footer */}
        <FooterPanel />
      </div>
    </div>
  )
}