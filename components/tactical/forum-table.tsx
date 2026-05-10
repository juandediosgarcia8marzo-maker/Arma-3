"use client"

import Link from "next/link"
import { MessageCircle, Users, AlertTriangle, Eye, MessagesSquare } from "lucide-react"

interface ForumEntry {
  id: string
  icon: React.ReactNode
  name: string
  description: string
  topics: number
  posts: number
  lastPost: {
    operator: string
    timestamp: string
    title: string
  }
  href: string
  isSecure?: boolean
  isAlert?: boolean
}

const forumData: ForumEntry[] = [
  {
    id: "1",
    icon: <Users className="w-5 h-5" />,
    name: "RECLUTAMIENTO",
    description: "Proceso de admision y evaluaciones",
    topics: 34,
    posts: 245,
    lastPost: {
      operator: "RecruitCMD",
      timestamp: "09-MAY-26 // 22:00Z",
      title: "NUEVA SOLICITUD // PENDIENTE"
    },
    href: "/social/reclutamiento",
    isAlert: true
  },
  {
    id: "2",
    icon: <AlertTriangle className="w-5 h-5" />,
    name: "SOPORTE TECNICO",
    description: "Problemas tecnicos y configuracion",
    topics: 67,
    posts: 423,
    lastPost: {
      operator: "TechSupport",
      timestamp: "09-MAY-26 // 18:45Z",
      title: "SOLUCION: ERROR SYNC MODS"
    },
    href: "/social/soporte"
  },
  {
    id: "3",
    icon: <MessageCircle className="w-5 h-5" />,
    name: "ZONA DE DESCANSO",
    description: "Conversaciones off-topic entre operadores",
    topics: 234,
    posts: 1567,
    lastPost: {
      operator: "Veteran_Wolf",
      timestamp: "10-MAY-26 // 13:20Z",
      title: "ACTUALIZACION ARMA 3 NUEVA"
    },
    href: "/social/descanso"
  }
]

function ForumRow({ entry }: { entry: ForumEntry }) {
  return (
    <Link 
      href={entry.href}
      className={`
        block group relative
        bg-panel/50 hover:bg-panel
        border border-border hover:border-primary/30
        rounded-sm p-3 md:p-4
        transition-all duration-200
      `}
    >
      {/* Corner targeting marks */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary/20 group-hover:border-primary/50 transition-colors" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-primary/20 group-hover:border-primary/50 transition-colors" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-primary/20 group-hover:border-primary/50 transition-colors" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary/20 group-hover:border-primary/50 transition-colors" />

      <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4">
        {/* Icon & Name Section */}
        <div className="flex items-center gap-3 md:w-1/3">
          <div className={`
            p-2 rounded-sm border
            ${entry.isAlert 
              ? "bg-tactical/10 border-tactical/30 text-tactical" 
              : entry.isSecure 
                ? "bg-primary/10 border-primary/30 text-primary"
                : "bg-metal-light/50 border-border text-muted-foreground group-hover:text-primary"
            }
            transition-colors duration-200
          `}>
            {entry.icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors tracking-wider truncate">
                {entry.name}
              </h3>
              {entry.isSecure && (
                <span className="px-1.5 py-0.5 text-[8px] bg-primary/20 text-primary rounded-sm border border-primary/30">
                  SECURE
                </span>
              )}
              {entry.isAlert && (
                <span className="px-1.5 py-0.5 text-[8px] bg-tactical/20 text-tactical rounded-sm border border-tactical/30 animate-pulse">
                  ALERT
                </span>
              )}
            </div>
            <p className="text-[10px] text-muted-foreground tracking-wide mt-0.5 truncate">
              {entry.description}
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="flex items-center gap-4 md:gap-6 md:w-1/4 pl-11 md:pl-0">
          <div className="flex items-center gap-1.5">
            <MessagesSquare className="w-3.5 h-3.5 text-primary/50" />
            <div className="flex flex-col">
              <span className="text-xs font-mono text-primary">{entry.topics}</span>
              <span className="text-[8px] text-muted-foreground tracking-wider">TOPICS</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5 text-tactical/50" />
            <div className="flex flex-col">
              <span className="text-xs font-mono text-tactical">{entry.posts}</span>
              <span className="text-[8px] text-muted-foreground tracking-wider">POSTS</span>
            </div>
          </div>
        </div>

        {/* Last Post Section */}
        <div className="flex-1 pl-11 md:pl-0 md:border-l md:border-border/50 md:pl-4">
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] text-primary truncate group-hover:text-primary/80">
              {entry.lastPost.title}
            </span>
            <div className="flex items-center gap-2 text-[9px] text-muted-foreground">
              <span className="text-tactical">{entry.lastPost.operator}</span>
              <span className="text-border">|</span>
              <span className="font-mono">{entry.lastPost.timestamp}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}

export function ForumTable() {
  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div className="relative bg-metal-dark/50 border border-border rounded-sm p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-1 h-6 bg-primary rounded-full" />
            <h2 className="text-sm font-bold text-foreground tracking-[0.2em] uppercase">
              FOROS DE LA COMUNIDAD
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-muted-foreground tracking-wider">
              TOTAL THREADS:
            </span>
            <span className="text-xs font-mono text-primary phosphor-text">
              {forumData.reduce((acc, entry) => acc + entry.topics, 0)}
            </span>
          </div>
        </div>
        
        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-primary/40" />
        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-primary/40" />
        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-primary/40" />
        <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-primary/40" />
      </div>

      {/* Forum Entries */}
      <div className="space-y-2">
        {forumData.map((entry) => (
          <ForumRow key={entry.id} entry={entry} />
        ))}
      </div>

      {/* Quick Stats Footer */}
      <div className="flex items-center justify-between text-[10px] text-muted-foreground px-2 pt-2 border-t border-border/30">
        <div className="flex items-center gap-4">
          <span>OPERADORES ONLINE: <span className="text-primary font-mono">24</span></span>
          <span>TOTAL POSTS: <span className="text-tactical font-mono">2,235</span></span>
        </div>
        <span className="tracking-wider">LAST UPDATE: 10-MAY-26 // 14:45Z</span>
      </div>
    </div>
  )
}
