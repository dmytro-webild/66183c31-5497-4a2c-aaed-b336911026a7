import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Media from "@/components/kit/Media";
import { Play, X, Eye, Video, Sparkles, Film } from "lucide-react";

export type VideoPortfolioItem = {
  id: string;
  title: string;
  brand: string;
  views: string;
  platform: "Instagram Reel" | "TikTok" | "UGC Video";
  thumbnailSrc: string;
  thumbnailAlt: string;
  videoUrl?: string;
  description: string;
};

const DEFAULT_VIDEOS: VideoPortfolioItem[] = [
  {
    id: "v1",
    title: "Morning Matcha Magic — 3-Step Recipe Reel",
    brand: "Oatly",
    views: "850K Views",
    platform: "Instagram Reel",
    thumbnailSrc: "https://images.pexels.com/photos/1813466/pexels-photo-1813466.jpeg?auto=compress&cs=tinysrgb&w=900&h=1600&fit=crop",
    thumbnailAlt: "Morning Matcha Reel vertical thumbnail",
    videoUrl: "https://videos.pexels.com/video-files/12691853/12691853-hd_1280_720_60fps.mp4",
    description: "High-energy aesthetic recipe reel featuring Oatly Barista Oat Milk and ceremonial green matcha. Generated over 850K organic views and 45K saves."
  },
  {
    id: "v2",
    title: "5-Minute Golden Turmeric Bowl Tutorial",
    brand: "Nutiva",
    views: "1.2M Views",
    platform: "TikTok",
    thumbnailSrc: "https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg?auto=compress&cs=tinysrgb&w=900&h=1600&fit=crop",
    thumbnailAlt: "Turmeric smoothie bowl video reel thumbnail",
    videoUrl: "https://videos.pexels.com/video-files/12691853/12691853-hd_1280_720_60fps.mp4",
    description: "Viral short-form recipe breakdown emphasizing organic coconut oil & turmeric powder with step-by-step text overlays."
  },
  {
    id: "v3",
    title: "Sourdough Avocado Toast Styling & Crunch",
    brand: "Simple Mills",
    views: "620K Views",
    platform: "UGC Video",
    thumbnailSrc: "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=900&h=1600&fit=crop",
    thumbnailAlt: "Avocado toast sound crisp video thumbnail",
    videoUrl: "https://videos.pexels.com/video-files/12691853/12691853-hd_1280_720_60fps.mp4",
    description: "Aesthetic ASMR sound design and macro photography highlights for Simple Mills organic crackers and sourdough toast."
  },
  {
    id: "v4",
    title: "Antioxidant Dragonfruit Acai Bowl",
    brand: "Sambazon",
    views: "490K Views",
    platform: "Instagram Reel",
    thumbnailSrc: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=900&h=1600&fit=crop",
    thumbnailAlt: "Acai bowl reel thumbnail vertical 9:16",
    videoUrl: "https://videos.pexels.com/video-files/12691853/12691853-hd_1280_720_60fps.mp4",
    description: "Vibrant tropical acai smoothie bowl assembly with slow-motion toppings drop and product highlight."
  }
];

type VideoPortfolioSectionProps = {
  label?: string;
  title?: string;
  videos?: VideoPortfolioItem[];
};

export default function VideoPortfolioSection({
  label = "/Brand Content & Media Portfolio",
  title = "Short-Form Video Reels & Viral Brand Content",
  videos = DEFAULT_VIDEOS
}: VideoPortfolioSectionProps) {
  const [activeVideo, setActiveVideo] = useState<VideoPortfolioItem | null>(null);

  return (
    <section id="media" className="relative bg-tint-1 py-[var(--section-space)] text-foreground border-y border-border">
      <div className="w-[var(--container)] mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2">
              {label}
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-primary max-w-2xl">
              {title}
            </h2>
          </div>
          <a href="#contact" className="btn-secondary">
            <p className="btn-label">Inquire Video Campaign</p>
          </a>
        </div>

        {/* Video Portfolio 9:16 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -6 }}
              className="group bg-background border border-border rounded-[var(--radius-card)] overflow-hidden flex flex-col shadow-sm cursor-pointer"
              onClick={() => setActiveVideo(item)}
            >
              {/* Vertical 9:16 Thumbnail Container with Play Overlay */}
              <div className="relative aspect-[9/16] w-full overflow-hidden bg-muted">
                <Media
                  src={item.thumbnailSrc}
                  alt={item.thumbnailAlt}
                  className="size-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 fill-current translate-x-0.5" />
                  </div>
                </div>

                {/* Top Badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                  <span className="bg-background/90 backdrop-blur-sm px-2.5 py-1 rounded-full font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary font-medium flex items-center gap-1 border border-border">
                    <Film className="w-3 h-3 text-primary" /> {item.platform}
                  </span>
                  <span className="bg-primary text-primary-foreground px-2.5 py-1 rounded-full font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] font-medium flex items-center gap-1 shadow">
                    <Eye className="w-3 h-3" /> {item.views}
                  </span>
                </div>
              </div>

              {/* Video Info */}
              <div className="p-4 flex flex-col justify-between flex-grow space-y-2">
                <div className="flex items-center gap-1.5 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  <Sparkles className="w-3.5 h-3.5 text-primary" />
                  <span>{item.brand}</span>
                </div>
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-primary group-hover:text-primary/80 transition-colors line-clamp-2">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Modal Player */}
        <AnimatePresence>
          {activeVideo && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative bg-background border border-border rounded-[var(--radius-card)] max-w-xl w-full p-6 shadow-2xl flex flex-col gap-4 max-h-[90vh] overflow-y-auto"
              >
                <button
                  onClick={() => setActiveVideo(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-tint-1 border border-border flex items-center justify-center hover:bg-background transition-colors text-primary"
                  aria-label="Close video player modal"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  <Video className="w-4 h-4 text-primary" />
                  <span>{activeVideo.platform} // {activeVideo.brand}</span>
                </div>

                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-primary pr-8">
                  {activeVideo.title}
                </h3>

                {/* 9:16 Video Player Area */}
                <div className="relative aspect-[9/16] w-full max-w-[320px] mx-auto rounded-[var(--radius-image)] overflow-hidden bg-black border border-border shadow-lg">
                  <video
                    src={activeVideo.videoUrl}
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster={activeVideo.thumbnailSrc}
                    className="size-full object-cover"
                  />
                </div>

                <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                  {activeVideo.description}
                </p>

                <div className="pt-2 flex items-center justify-between border-t border-border">
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary font-medium">
                    {activeVideo.views}
                  </span>
                  <a
                    href="#contact"
                    onClick={() => setActiveVideo(null)}
                    className="btn-primary"
                  >
                    <p className="btn-label">Inquire Similar Video</p>
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
