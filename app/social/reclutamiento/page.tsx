import { HeaderPanel } from "@/components/tactical/header-panel"
import { NavigationBar } from "@/components/tactical/navigation-bar"
import { FooterPanel } from "@/components/tactical/footer-panel"
import { ScanLineOverlay } from "@/components/tactical/scan-line-overlay"
import { ReclutamientoContent } from "@/components/tactical/reclutamiento-content"

export default function ReclutamientoPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Scan line overlay effect */}
      <ScanLineOverlay />
      
      {/* Header */}
      <HeaderPanel />
      
      {/* Navigation */}
      <NavigationBar currentPage="social" />
      
      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6">
        <ReclutamientoContent />
      </main>
      
      {/* Footer */}
      <FooterPanel />
    </div>
  )
}
