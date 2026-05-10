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
        <main className="flex-1 p-4 md:p-6">
          <MediaGallery />
        </main>
        
        {/* Footer */}
        <FooterPanel />
      </div>
    </div>
  )
}
