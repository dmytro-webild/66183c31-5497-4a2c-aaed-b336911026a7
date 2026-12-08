import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "motion/react";
import Media from "@/components/kit/Media";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

export type RecipeImageItem = {
  id: string;
  imageSrc?: string;
  videoSrc?: string;
  imageAlt: string;
};

const RECIPE_PICS: RecipeImageItem[] = [
  {
    id: "1",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796668615372-f28k0xv5.jpg",
    imageAlt: "Passionfruit turmeric smoothie"
  },
  {
    id: "2",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796668560135-mf98hmof.png",
    imageAlt: "Crispy seeded avocado toast"
  },
  {
    id: "3",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796654505840-q6b2hpq6.jpg",
    imageAlt: "Iced matcha oat milk latte"
  },
  {
    id: "4",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796667897578-2ax4vdjh.jpg",
    imageAlt: "Wild berry acai bowl"
  },
  {
    id: "5",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796752829769-ydc8fdsq.mp4#_wi=3",
    videoSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796752829769-ydc8fdsq.mp4#_wi=4",
    imageAlt: "Nourish buddha bowl"
  }
];

export type RecipeSlideshowProps = {
  recipes?: RecipeImageItem[];
};

export default function RecipeSlideshow({
  recipes = RECIPE_PICS
}: RecipeSlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const total = recipes.length;

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diffX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diffX) > 40) {
      if (diffX > 0) prevSlide();
      else nextSlide();
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="recipe-slideshow"
      className="relative bg-background py-[var(--section-space)] text-foreground overflow-hidden"
    >
      <div className="w-[var(--container)] mx-auto">
        {/* Carousel Backdrop Frame */}
        <div
          className="relative bg-tint-1/60 border border-border rounded-[var(--radius-card)] p-6 sm:p-10 md:p-14 overflow-hidden shadow-sm"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Decorative background ambient glow */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

          {/* 3D Perspective Gallery Container */}
          <div className="relative min-h-[380px] sm:min-h-[460px] md:min-h-[520px] flex items-center justify-center [perspective:1200px]">
            <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md aspect-[9/16] flex items-center justify-center">
              {recipes.map((item, index) => {
                let diff = index - activeIndex;
                if (diff > total / 2) diff -= total;
                if (diff < -total / 2) diff += total;

                const isCenter = diff === 0;

                return (
                  <motion.div
                    key={item.id}
                    onClick={() => setActiveIndex(index)}
                    animate={{
                      x: `${diff * 58}%`,
                      scale: isCenter ? 1 : Math.max(0.68, 1 - Math.abs(diff) * 0.16),
                      rotateY: diff * -16,
                      z: isCenter ? 0 : -Math.abs(diff) * 110,
                      opacity: Math.max(0.25, 1 - Math.abs(diff) * 0.35),
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 26
                    }}
                    style={{
                      zIndex: 30 - Math.abs(diff) * 10,
                      transformStyle: "preserve-3d"
                    }}
                    className={`absolute inset-0 cursor-pointer rounded-[var(--radius-image)] overflow-hidden border transition-all duration-300 ${
                      isCenter
                        ? "border-primary/50 shadow-2xl ring-1 ring-primary/30"
                        : "border-border shadow-md hover:border-primary/30"
                    }`}
                  >
                    <div className="relative size-full overflow-hidden bg-muted">
                      <Media
                        src={item.imageSrc || item.videoSrc}
                        alt={item.imageAlt}
                        className="size-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                      {isCenter && (
                        <div className="absolute top-3 right-3 pointer-events-none z-10 bg-background/80 backdrop-blur-md p-2 rounded-full border border-border text-primary shadow">
                          <Sparkles className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Visual Controls & Pagination - Purely visual, NO TEXT */}
          <div className="relative z-40 mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-border/40">
            {/* Left/Right Navigation Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={prevSlide}
                aria-label="Previous recipe slide"
                className="w-12 h-12 rounded-full border border-border bg-background hover:bg-primary hover:text-primary-foreground text-primary shadow-sm hover:scale-105 active:scale-95 transition-all flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-primary/40 cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextSlide}
                aria-label="Next recipe slide"
                className="w-12 h-12 rounded-full border border-border bg-background hover:bg-primary hover:text-primary-foreground text-primary shadow-sm hover:scale-105 active:scale-95 transition-all flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-primary/40 cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Pagination Dots */}
            <div className="flex items-center gap-2">
              {recipes.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-3 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? "w-9 bg-primary"
                      : "w-3 bg-border hover:bg-primary/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
