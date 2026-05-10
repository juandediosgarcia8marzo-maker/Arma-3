"use client"

import { useState } from "react"
import { Play, Image as ImageIcon, X, ChevronLeft, ChevronRight, Calendar, User, Eye } from "lucide-react"

interface MediaItem {
  id: string
  type: "image" | "video"
  thumbnail: string
  src: string
  title: string
  author: string
  date: string
  views: number
  operation?: string
}

// ============================================================
// GALERIA DE MEDIOS - TASK FORCE GREEN
// ============================================================
// Para agregar contenido, agrega objetos al array siguiendo este formato:
//
// Para IMAGENES:
// {
//   id: "1",                    // ID unico
//   type: "image",              // Tipo: "image"
//   thumbnail: "/tu-imagen.jpg", // Ruta de la miniatura (puede ser la misma que src)
//   src: "/tu-imagen.jpg",       // Ruta de la imagen completa
//   title: "TITULO DE LA IMAGEN",
//   author: "NOMBRE_AUTOR",
//   date: "10-MAY-26",
//   views: 100,
//   operation: "NOMBRE OPERACION"  // Opcional
// }
//
// Para VIDEOS (YouTube):
// {
//   id: "2",
//   type: "video",
//   thumbnail: "/miniatura-video.jpg",  // Imagen de preview
//   src: "https://www.youtube.com/embed/VIDEO_ID",  // URL de embed de YouTube
//   title: "TITULO DEL VIDEO",
//   author: "NOMBRE_AUTOR",
//   date: "09-MAY-26",
//   views: 200,
//   operation: "NOMBRE OPERACION"  // Opcional
// }
// ============================================================

const mediaItems: MediaItem[] = [
  // Agrega tu contenido aqui
]

export function MediaGallery() {
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null)
  const [filter, setFilter] = useState<"all" | "image" | "video">("all")

  const filteredItems = mediaItems.filter(item => 
    filter === "all" || item.type === filter
  )

  const handlePrev = () => {
    if (!selectedMedia) return
    const currentIndex = filteredItems.findIndex(item => item.id === selectedMedia.id)
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : filteredItems.length - 1
    setSelectedMedia(filteredItems[prevIndex])
  }

  const handleNext = () => {
    if (!selectedMedia) return
    const currentIndex = filteredItems.findIndex(item => item.id === selectedMedia.id)
    const nextIndex = currentIndex < filteredItems.length - 1 ? currentIndex + 1 : 0
    setSelectedMedia(filteredItems[nextIndex])
  }

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-1 h-8 bg-primary rounded-full shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
          <div>
            <h2 className="text-primary text-lg tracking-[0.2em] font-bold phosphor-text uppercase">
              GALERIA DE OPERACIONES
            </h2>
            <p className="text-muted-foreground text-xs tracking-wider mt-0.5">
              ARCHIVOS MULTIMEDIA // TASK FORCE GREEN
            </p>
          </div>
        </div>
        
        {/* Filter Tabs */}
        <div className="flex items-center gap-2">
          <FilterTab 
            label="TODOS" 
            active={filter === "all"} 
            onClick={() => setFilter("all")}
            count={mediaItems.length}
          />
          <FilterTab 
            label="IMAGENES" 
            active={filter === "image"} 
            onClick={() => setFilter("image")}
            count={mediaItems.filter(i => i.type === "image").length}
            icon={<ImageIcon className="w-3 h-3" />}
          />
          <FilterTab 
            label="VIDEOS" 
            active={filter === "video"} 
            onClick={() => setFilter("video")}
            count={mediaItems.filter(i => i.type === "video").length}
            icon={<Play className="w-3 h-3" />}
          />
        </div>
      </div>

      {/* Gallery Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredItems.map((item) => (
            <MediaCard 
              key={item.id} 
              item={item} 
              onClick={() => setSelectedMedia(item)} 
            />
          ))}
        </div>
      ) : (
        <div className="relative bg-panel border border-dashed border-border rounded-sm p-12">
          <div className="absolute top-0 left-0 w-3 h-3 border-l-2 border-t-2 border-primary/30" />
          <div className="absolute top-0 right-0 w-3 h-3 border-r-2 border-t-2 border-primary/30" />
          <div className="absolute bottom-0 left-0 w-3 h-3 border-l-2 border-b-2 border-primary/30" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-r-2 border-b-2 border-primary/30" />
          
          <div className="flex flex-col items-center justify-center text-center">
            <ImageIcon className="w-12 h-12 text-muted-foreground/30 mb-4" />
            <p className="text-muted-foreground text-sm tracking-wider mb-1">
              // SIN CONTENIDO DISPONIBLE //
            </p>
            <p className="text-muted-foreground/50 text-xs tracking-wider">
              ARCHIVOS MULTIMEDIA PROXIMAMENTE
            </p>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {selectedMedia && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedMedia(null)}
        >
          <div 
            className="relative max-w-5xl w-full bg-metal-dark border border-border rounded-sm panel-bevel"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button 
              onClick={() => setSelectedMedia(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-panel border border-border rounded-sm flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Navigation */}
            <button 
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-panel border border-border rounded-sm flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-panel border border-border rounded-sm flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Media Content */}
            <div className="aspect-video bg-black rounded-t-sm overflow-hidden">
              {selectedMedia.type === "image" ? (
                <img 
                  src={selectedMedia.src} 
                  alt={selectedMedia.title}
                  className="w-full h-full object-contain"
                />
              ) : (
                <iframe
                  src={selectedMedia.src}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>

            {/* Info Panel */}
            <div className="p-4 border-t border-border">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div>
                  <h3 className="text-primary text-sm tracking-wider font-bold phosphor-text">
                    {selectedMedia.title}
                  </h3>
                  {selectedMedia.operation && (
                    <span className="inline-block mt-1 px-2 py-0.5 bg-tactical/10 border border-tactical/30 rounded-sm text-[10px] text-tactical tracking-wider">
                      OP: {selectedMedia.operation}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {selectedMedia.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {selectedMedia.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {selectedMedia.views}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function FilterTab({ 
  label, 
  active, 
  onClick,
  count,
  icon
}: { 
  label: string
  active: boolean
  onClick: () => void
  count: number
  icon?: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={`
        relative px-3 py-2 rounded-sm border transition-all duration-150
        flex items-center gap-2
        ${active 
          ? "bg-primary/10 border-primary/50 text-primary shadow-[0_0_10px_rgba(34,197,94,0.15)]" 
          : "bg-panel border-border text-muted-foreground hover:border-primary/30 hover:text-primary/70"
        }
      `}
    >
      {icon}
      <span className="text-[10px] tracking-wider font-bold">{label}</span>
      <span className={`
        text-[9px] px-1.5 py-0.5 rounded-sm
        ${active ? "bg-primary/20 text-primary" : "bg-muted/50 text-muted-foreground"}
      `}>
        {count}
      </span>
    </button>
  )
}

function MediaCard({ item, onClick }: { item: MediaItem; onClick: () => void }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        relative group cursor-pointer
        bg-panel border rounded-sm overflow-hidden
        transition-all duration-200
        ${isHovered 
          ? "border-primary/50 shadow-[0_0_15px_rgba(34,197,94,0.15)]" 
          : "border-border"
        }
      `}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden bg-black">
        <img 
          src={item.thumbnail} 
          alt={item.title}
          className={`
            w-full h-full object-cover transition-transform duration-300
            ${isHovered ? "scale-105" : "scale-100"}
          `}
        />
        
        {/* Overlay */}
        <div className={`
          absolute inset-0 bg-black/40 transition-opacity duration-200
          ${isHovered ? "opacity-60" : "opacity-40"}
        `} />

        {/* Media Type Badge */}
        <div className="absolute top-2 left-2 px-2 py-1 bg-black/70 border border-primary/30 rounded-sm flex items-center gap-1">
          {item.type === "video" ? (
            <Play className="w-3 h-3 text-tactical" />
          ) : (
            <ImageIcon className="w-3 h-3 text-primary" />
          )}
          <span className="text-[9px] text-white/80 tracking-wider uppercase">
            {item.type === "video" ? "VIDEO" : "IMG"}
          </span>
        </div>

        {/* Play button for videos */}
        {item.type === "video" && (
          <div className={`
            absolute inset-0 flex items-center justify-center
            transition-opacity duration-200
            ${isHovered ? "opacity-100" : "opacity-70"}
          `}>
            <div className="w-12 h-12 rounded-full bg-tactical/80 flex items-center justify-center shadow-[0_0_20px_rgba(251,146,60,0.4)]">
              <Play className="w-5 h-5 text-white ml-0.5" fill="white" />
            </div>
          </div>
        )}

        {/* Corner accents on hover */}
        <div className={`
          absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary transition-opacity duration-200
          ${isHovered ? "opacity-100" : "opacity-0"}
        `} />
        <div className={`
          absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary transition-opacity duration-200
          ${isHovered ? "opacity-100" : "opacity-0"}
        `} />
        <div className={`
          absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary transition-opacity duration-200
          ${isHovered ? "opacity-100" : "opacity-0"}
        `} />
        <div className={`
          absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary transition-opacity duration-200
          ${isHovered ? "opacity-100" : "opacity-0"}
        `} />
      </div>

      {/* Info */}
      <div className="p-3 space-y-2">
        <h3 className={`
          text-xs tracking-wider font-bold line-clamp-1 transition-colors duration-200
          ${isHovered ? "text-primary phosphor-text" : "text-foreground"}
        `}>
          {item.title}
        </h3>
        
        <div className="flex items-center justify-between text-[10px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <User className="w-3 h-3" />
            {item.author}
          </span>
          <span className="flex items-center gap-1">
            <Eye className="w-3 h-3" />
            {item.views}
          </span>
        </div>

        {item.operation && (
          <div className="pt-1 border-t border-border/50">
            <span className="text-[9px] text-tactical/70 tracking-wider">
              OP: {item.operation}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
