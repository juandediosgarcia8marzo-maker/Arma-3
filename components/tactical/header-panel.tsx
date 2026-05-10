"use client"

import { useState, useEffect } from "react"
import { TaskForceInsignia } from "./taskforce-insignia"
import { Signal } from "lucide-react"

export function HeaderPanel() {
  const [zuluTime, setZuluTime] = useState("")
  const [signalStrength, setSignalStrength] = useState(4)

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const hours = now.getUTCHours().toString().padStart(2, "0")
      const minutes = now.getUTCMinutes().toString().padStart(2, "0")
      const seconds = now.getUTCSeconds().toString().padStart(2, "0")
      setZuluTime(`${hours}:${minutes}:${seconds}Z`)
    }
    
    updateTime()
    const interval = setInterval(updateTime, 1000)
    
    // Simulate signal fluctuation
    const signalInterval = setInterval(() => {
      setSignalStrength(Math.floor(Math.random() * 2) + 3) // 3-4 bars
    }, 3000)
    
    return () => {
      clearInterval(interval)
      clearInterval(signalInterval)
    }
  }, [])

  return (
    <header className="relative">
      {/* Main header panel */}
      <div className="bg-metal-dark border-b-2 border-border panel-bevel metal-texture">
        {/* Decorative screws */}
        <div className="absolute top-3 left-3 screw-hole" />
        <div className="absolute top-3 right-3 screw-hole" />
        <div className="absolute bottom-3 left-3 screw-hole" />
        <div className="absolute bottom-3 right-3 screw-hole" />
        
        <div className="px-6 py-4 md:px-8 md:py-5">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Unit Insignia and Title */}
            <div className="flex items-center gap-4 md:gap-6">
              <TaskForceInsignia />
              <div className="flex flex-col">
                <h1 className="text-primary text-sm md:text-base tracking-[0.3em] font-bold phosphor-text uppercase">
                  TASK FORCE GREEN
                </h1>
                <span className="text-muted-foreground text-xs tracking-[0.2em] uppercase mt-1">
                  COMMAND NETWORK // SECURE CHANNEL
                </span>
              </div>
            </div>
            
            {/* Comms Status */}
            <div className="flex items-center gap-4">
              <div className="bg-panel border border-tactical/50 rounded-sm p-2 md:p-3 flex items-center gap-3 min-h-[50px]">
                <div className="flex items-center gap-1">
                  <Signal className="w-4 h-4 text-tactical" />
                  <SignalMeter strength={signalStrength} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-tactical tracking-wider tactical-orange-glow">
                    COMMS STATUS
                  </span>
                  <span className="text-[9px] text-tactical/70 font-bold">
                    {zuluTime}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative bottom edge */}
      <div className="h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
    </header>
  )
}

function SignalMeter({ strength }: { strength: number }) {
  return (
    <div className="flex items-end gap-[2px] h-3">
      {[1, 2, 3, 4, 5].map((bar) => (
        <div
          key={bar}
          className={`
            w-[3px] rounded-sm transition-all duration-300
            ${bar <= strength ? "bg-tactical shadow-[0_0_4px_rgba(251,146,60,0.5)]" : "bg-muted"}
          `}
          style={{ height: `${bar * 2 + 2}px` }}
        />
      ))}
    </div>
  )
}
