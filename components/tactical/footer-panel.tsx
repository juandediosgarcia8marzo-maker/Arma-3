"use client"

import { useState, useEffect } from "react"
import { Shield, Wifi, HardDrive, Cpu } from "lucide-react"

export function FooterPanel() {
  const [zuluTime, setZuluTime] = useState("")
  const [systemStats, setSystemStats] = useState({
    cpu: 23,
    memory: 67,
    network: "STABLE"
  })

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const day = now.getUTCDate().toString().padStart(2, "0")
      const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]
      const month = months[now.getUTCMonth()]
      const year = now.getUTCFullYear().toString().slice(-2)
      const hours = now.getUTCHours().toString().padStart(2, "0")
      const minutes = now.getUTCMinutes().toString().padStart(2, "0")
      const seconds = now.getUTCSeconds().toString().padStart(2, "0")
      setZuluTime(`${day}-${month}-${year} // ${hours}:${minutes}:${seconds}Z`)
    }
    
    updateTime()
    const interval = setInterval(updateTime, 1000)
    
    // Simulate system stats fluctuation
    const statsInterval = setInterval(() => {
      setSystemStats({
        cpu: Math.floor(Math.random() * 15) + 20,
        memory: Math.floor(Math.random() * 10) + 65,
        network: Math.random() > 0.1 ? "STABLE" : "FLUCTUATING"
      })
    }, 5000)
    
    return () => {
      clearInterval(interval)
      clearInterval(statsInterval)
    }
  }, [])

  return (
    <footer className="bg-metal-dark border-t border-border panel-bevel">
      <div className="px-4 md:px-6 py-3">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* System Status */}
          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            {/* Zulu Time */}
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
              <span className="text-[10px] text-muted-foreground tracking-wider">ZULU TIME:</span>
              <span className="text-xs text-primary font-bold tracking-wider phosphor-text">
                {zuluTime}
              </span>
            </div>
            
            {/* Divider */}
            <div className="hidden md:block w-px h-4 bg-border" />
            
            {/* System Stats */}
            <div className="hidden lg:flex items-center gap-4">
              <StatusIndicator 
                icon={<Cpu className="w-3 h-3" />}
                label="CPU"
                value={`${systemStats.cpu}%`}
              />
              <StatusIndicator 
                icon={<HardDrive className="w-3 h-3" />}
                label="MEM"
                value={`${systemStats.memory}%`}
              />
              <StatusIndicator 
                icon={<Wifi className="w-3 h-3" />}
                label="NET"
                value={systemStats.network}
                isWarning={systemStats.network !== "STABLE"}
              />
            </div>
            
            {/* Security Status */}
            <div className="flex items-center gap-2">
              <Shield className="w-3 h-3 text-primary" />
              <span className="text-[10px] text-primary/70 tracking-wider">
                ENCRYPTION: <span className="text-primary">AES-256</span>
              </span>
            </div>
          </div>
          
          {/* Version Info */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-muted-foreground/50 tracking-wider">
              TFG-NET v2.4.1
            </span>
          </div>
        </div>
      </div>
      
      {/* Bottom decorative strip */}
      <div className="h-1 bg-gradient-to-r from-primary/20 via-transparent to-tactical/20" />
    </footer>
  )
}

function StatusIndicator({ 
  icon, 
  label, 
  value, 
  isWarning = false 
}: { 
  icon: React.ReactNode
  label: string
  value: string
  isWarning?: boolean
}) {
  return (
    <div className="flex items-center gap-1.5">
      <div className={isWarning ? "text-tactical" : "text-muted-foreground"}>
        {icon}
      </div>
      <span className="text-[9px] text-muted-foreground/70 tracking-wider">{label}:</span>
      <span className={`
        text-[10px] font-bold tracking-wider
        ${isWarning ? "text-tactical tactical-orange-glow" : "text-primary/70"}
      `}>
        {value}
      </span>
    </div>
  )
}
