import { HeaderPanel } from "@/components/tactical/header-panel"
import { NavigationBar } from "@/components/tactical/navigation-bar"
import { ForumTable } from "@/components/tactical/forum-table"
import { FooterPanel } from "@/components/tactical/footer-panel"
import { ScanLineOverlay } from "@/components/tactical/scan-line-overlay"

export default function SocialPage() {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* CRT Scan Line Effect */}
      <ScanLineOverlay />
      
      {/* Background Grid Pattern */}
      <div 
        className="fixed inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(34, 197, 94, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 197, 94, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px'
        }}
      />
      
      {/* Main Layout */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <HeaderPanel />
        
        {/* Navigation */}
        <NavigationBar currentPage="social" />
        
        {/* Main Content Area */}
        <main className="flex-1 p-4 md:p-6">
          <ForumTable />
        </main>
        
        {/* Footer */}
        <FooterPanel />
      </div>
    </div>
  )
}
