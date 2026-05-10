"use client"

export function ScanLineOverlay() {
  return (
    <>
      {/* CRT scan lines effect */}
      <div 
        className="fixed inset-0 pointer-events-none z-50 opacity-[0.03]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0, 0, 0, 0.3) 2px,
            rgba(0, 0, 0, 0.3) 4px
          )`
        }}
      />
      
      {/* Subtle vignette effect */}
      <div 
        className="fixed inset-0 pointer-events-none z-40"
        style={{
          background: `radial-gradient(
            ellipse at center,
            transparent 0%,
            transparent 60%,
            rgba(0, 0, 0, 0.3) 100%
          )`
        }}
      />
      
      {/* Animated scan line */}
      <div 
        className="fixed left-0 right-0 h-px pointer-events-none z-50 opacity-10"
        style={{
          background: `linear-gradient(
            90deg,
            transparent 0%,
            rgba(34, 197, 94, 0.5) 50%,
            transparent 100%
          )`,
          animation: "scan-line 8s linear infinite"
        }}
      />
      
      {/* Corner frame decorations */}
      <div className="fixed top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-primary/20 pointer-events-none z-30" />
      <div className="fixed top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-primary/20 pointer-events-none z-30" />
      <div className="fixed bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-primary/20 pointer-events-none z-30" />
      <div className="fixed bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-primary/20 pointer-events-none z-30" />
    </>
  )
}
