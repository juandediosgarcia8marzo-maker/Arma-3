"use client"

export function TaskForceInsignia() {
  return (
    <div className="relative w-14 h-14 md:w-16 md:h-16 flex-shrink-0">
      {/* Outer ring */}
      <div className="absolute inset-0 rounded-full border-2 border-primary/40 bg-metal-dark" />
      
      {/* Inner etched effect */}
      <div className="absolute inset-1 rounded-full border border-primary/20 bg-gradient-to-br from-metal-light/50 to-metal-dark" />
      
      {/* TFG Logo SVG - Military Shield with Arrow */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)] text-primary drop-shadow-[0_0_4px_rgba(34,197,94,0.4)]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Shield outline */}
        <path d="M50 15 L75 25 L75 50 C75 70 50 85 50 85 C50 85 25 70 25 50 L25 25 Z" />
        
        {/* Arrow pointing up - tactical symbol */}
        <path d="M50 30 L50 65" strokeWidth="3" />
        <path d="M40 45 L50 30 L60 45" strokeWidth="3" />
        
        {/* Horizontal bars */}
        <path d="M35 55 L45 55" strokeWidth="2" />
        <path d="M55 55 L65 55" strokeWidth="2" />
        
        {/* TFG letters hint at bottom */}
        <text 
          x="50" 
          y="75" 
          textAnchor="middle" 
          fontSize="10" 
          fill="currentColor" 
          stroke="none"
          className="font-mono font-bold"
        >
          TFG
        </text>
      </svg>
      
      {/* Corner bolts */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-metal-light border border-primary/20" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-metal-light border border-primary/20" />
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-metal-light border border-primary/20" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-metal-light border border-primary/20" />
      
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-full opacity-50" style={{
        boxShadow: "0 0 15px rgba(34, 197, 94, 0.15), inset 0 0 10px rgba(34, 197, 94, 0.1)"
      }} />
    </div>
  )
}
