"use client"

import Link from "next/link"
import { ArrowLeft, MessageCircle, FileText } from "lucide-react"

// ============================================================
// ZONA DE DESCANSO - TASK FORCE GREEN
// ============================================================
// Para agregar posts/threads, agrega objetos al array siguiendo este formato:
//
// {
//   id: "1",
//   title: "TITULO DEL POST",
//   author: "NOMBRE_AUTOR",
//   date: "10-MAY-26",
//   content: "Contenido del post aqui...",
//   isPinned: true  // Opcional, para fijar arriba
// }
// ============================================================

interface Post {
  id: string
  title: string
  author: string
  date: string
  content: string
  isPinned?: boolean
}

const posts: Post[] = [
  // Agrega tu contenido aqui
]

export function DescansoContent() {
  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div className="relative bg-metal-dark/50 border border-border rounded-sm p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link 
              href="/social"
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-xs tracking-wider">VOLVER</span>
            </Link>
            <div className="w-px h-6 bg-border" />
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 border border-primary/30 rounded-sm">
                <MessageCircle className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-foreground tracking-[0.2em] uppercase">
                  ZONA DE DESCANSO
                </h2>
                <p className="text-[10px] text-muted-foreground tracking-wider">
                  CONVERSACIONES OFF-TOPIC ENTRE OPERADORES
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-primary/40" />
        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-primary/40" />
        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-primary/40" />
        <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-primary/40" />
      </div>

      {/* Posts List */}
      {posts.length > 0 ? (
        <div className="space-y-3">
          {posts.map((post) => (
            <div 
              key={post.id}
              className="relative bg-panel/50 border border-border rounded-sm p-4 hover:border-primary/30 transition-colors"
            >
              {post.isPinned && (
                <span className="absolute top-2 right-2 px-2 py-0.5 text-[8px] bg-primary/20 text-primary rounded-sm border border-primary/30">
                  FIJADO
                </span>
              )}
              <div className="flex items-start gap-3">
                <div className="p-2 bg-metal-light/50 border border-border rounded-sm">
                  <FileText className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-foreground tracking-wider">
                    {post.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                    {post.content}
                  </p>
                  <div className="flex items-center gap-2 mt-3 text-[10px] text-muted-foreground">
                    <span className="text-primary">{post.author}</span>
                    <span className="text-border">|</span>
                    <span className="font-mono">{post.date}</span>
                  </div>
                </div>
              </div>
              
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary/20" />
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-primary/20" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-primary/20" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary/20" />
            </div>
          ))}
        </div>
      ) : (
        <div className="relative bg-panel border border-dashed border-border rounded-sm p-12">
          <div className="absolute top-0 left-0 w-3 h-3 border-l-2 border-t-2 border-primary/30" />
          <div className="absolute top-0 right-0 w-3 h-3 border-r-2 border-t-2 border-primary/30" />
          <div className="absolute bottom-0 left-0 w-3 h-3 border-l-2 border-b-2 border-primary/30" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-r-2 border-b-2 border-primary/30" />
          
          <div className="flex flex-col items-center justify-center text-center">
            <MessageCircle className="w-12 h-12 text-muted-foreground/30 mb-4" />
            <p className="text-muted-foreground text-sm tracking-wider mb-1">
              // SIN CONTENIDO DISPONIBLE //
            </p>
            <p className="text-muted-foreground/50 text-xs tracking-wider">
              ZONA DE DESCANSO PROXIMAMENTE
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
