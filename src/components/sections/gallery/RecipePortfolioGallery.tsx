import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import Media from "@/components/kit/Media";
import {
  Sparkles,
  Utensils,
  Heart,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Clock,
  LayoutGrid,
  Layers,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

export type RecipePortfolioItem = {
  id: string;
  title: string;
  category: "all" | "smoothies" | "breakfast" | "bowls" | "desserts";
  categoryLabel: string;
  imageSrc?: string;
  imageAlt: string;
  videoSrc?: string;
  brandPartner?: string;
  prepTime: string;
  likes?: number | string;
  dietary: string[];
  description: string;
};

const PORTFOLIO_ITEMS: RecipePortfolioItem[] = [
  {
    id: "r1",
    title: "CHOCOLATE MAGIC SHELL YOGURT PARFAIT",
    category: "smoothies",
    categoryLabel: "Smoothies & Drinks",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796748848300-2sugvuro.mp4",
    imageAlt: "Smoothies pineapple with lime",
    brandPartner: "",
    prepTime: "",
    likes: "",
    dietary: [],
    description: "The focus was on highlighting the yogurt’s texture and keeping it in its natural state. Since this was an important part of the campaign, I chose a recipe that wouldn’t require cooking or freezing the yogurt. Instead, I kept it simple with layers of yogurt and chocolate, allowing the product to really speak for itself. The idea was to let people see the yogurt up close while turning it into an easy-to-make dessert that people could get excited about."
  },
  {
    id: "r2",
    title: "MATCHA IN AN APPLE",
    category: "breakfast",
    categoryLabel: "",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796749053878-w5mwzccf.mp4",
    imageAlt: "Slice of bread with avocado pasta and veggies close-up",
    brandPartner: "Artisan Breads",
    prepTime: "",
    likes: "",
    dietary: [],
    description: "For this video, we wanted to find a fun and unexpected way to serve matcha while creating a fall-inspired recipe. Instead of using a regular cup, we thought, why not use an apple? It was a simple little twist that made the recipe feel more creative and seasonal, while giving the video a visual hook right from the start."
  },
  {
    id: "r3",
    title: "PEACH STRAWBERRY COCONUT REFRESHER",
    category: "smoothies",
    categoryLabel: "",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796681242808-4t3tnd84.mp4",
    imageAlt: "Close up on green smoothie",
    brandPartner: "Uji Botanicals",
    prepTime: "",
    likes: "",
    dietary: [],
    description: "The concept was to create a refreshing drink with distinct, colorful layers that would make the coconut water stand out. I played with different ingredients, colors, and textures to give each layer its own look while bringing everything together into one cohesive drink. The result was a bright, visually engaging recipe that made the product part of something fun and refreshing."
  },
  {
    id: "r4",
    title: "CHOCOLATE CREATINE BROWNIES",
    category: "bowls",
    categoryLabel: "Nourish Bowls",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796749340722-af610oso.mp4",
    imageAlt: "Delicious and healthy smoothie bowl with fresh fruit",
    brandPartner: "Pure Superfoods",
    prepTime: "12 MIN",
    likes: "",
    dietary: [],
    description: "The idea was to show creatine in a different way, beyond the usual routine of mixing it with water. I wanted to bring the product into a familiar recipe, so I chose chocolate brownies as a fun and approachable way to demonstrate another way it could "
  },
  {
    id: "r5",
    title: "CREAMY CRISPY APPLE CIDER",
    category: "bowls",
    categoryLabel: "",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796685123642-ubua2430.mp4",
    imageAlt: "Tasty and healthy oatmeal porridge with fruit, berry and flax seeds",
    brandPartner: "Earth Harvest",
    prepTime: "25 MIN",
    likes: "",
    dietary: [],
    description: "The focus was on making the featured apple caramel flavor the inspiration for the entire drink. Rather than simply adding the shot to a recipe, I built the flavor combination around it, choosing ingredients that complemented its notes and brought everything together. This allowed the featured product to feel like a natural part of the recipe, with a finished drink that was cohesive in both flavor and presentation."
  },
  {
    id: "r6",
    title: "RASPBERRY BAKED OATMEAL",
    category: "desserts",
    categoryLabel: "Sweet Treats",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796751468196-tlj5qpba.mp4",
    imageAlt: "Delicious baked cake with pink cream and chocolates",
    brandPartner: "Sweet Organic",
    prepTime: "20 MIN",
    likes: "",
    dietary: ["", "", ""],
    description: "The brand wanted a heart-shaped presentation for this recipe, so I incorporated that idea using heart-shaped ramekins. I wanted the visual concept to feel intentional and carry through the video, rather than just being a detail in the final shot. This helped bring the campaign’s creative direction to life while giving a familiar breakfast recipe a more playful and distinctive presentation."
  },
  {
    id: "r7",
    title: "PUMPKIN CHEESECAKE MUFFINS",
    category: "bowls",
    categoryLabel: "",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796752829769-ydc8fdsq.mp4#_wi=1",
    videoSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796752829769-ydc8fdsq.mp4#_wi=2",
    imageAlt: "Delicious chickpea salad with avocado and feta cheese, top view",
    prepTime: "20 MIN",
    likes: "",
    dietary: ["", ""],
    description: "I wanted to highlight the versatility of the yogurt by showing how it could be used in different ways within one recipe. I incorporated it into both the muffin batter and the creamy cheesecake-style filling, giving the video two opportunities to showcase the product. Pairing that with a seasonal pumpkin recipe made for a cozy, familiar concept that was both visually appealing and a natural fit for fall."
  },
  {
    id: "r8",
    title: "CHOCOLATE-COVERED GRAPE CLUSTERS",
    category: "desserts",
    categoryLabel: "",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796682279569-boc8xj0s.mp4",
    imageAlt: "Close up on delicious acai cereal bowl",
    prepTime: "10 MIN",
    likes: "",
    dietary: ["", "", ""],
    description: "The goal was to show how easily the yogurt cups could fit into everyday snacks. I wanted to create something simple and approachable that people could easily recreate at home, using the yogurt as the base for a fun little treat. It was a way to highlight the convenience of the product while showing that even a simple yogurt cup can become part of something creative and enjoyable."
  }
];

type RecipePortfolioGalleryProps = {
  label?: string;
  title?: string;
};

export default function RecipePortfolioGallery({
  label = "Portfolio",
  title = "A Taste of My Work"
}: RecipePortfolioGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"slide" | "grid">("slide");
  const [activeIndex, setActiveIndex] = useState(0);
  const [likedItems, setLikedItems] = useState<Record<string, boolean>>({});
  const [likeCounts, setLikeCounts] = useState<Record<string, number | string>>(() => {
    const initial: Record<string, number | string> = {};
    PORTFOLIO_ITEMS.forEach((item) => {
      initial[item.id] = item.likes ?? "";
    });
    return initial;
  });
  const [selectedModalItem, setSelectedModalItem] = useState<RecipePortfolioItem | null>(null);

  // Filter items based on active category
  const filteredItems = PORTFOLIO_ITEMS.filter(
    (item) => selectedCategory === "all" || item.category === selectedCategory
  );

  const total = filteredItems.length;

  // Reset active index when category changes
  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCategory]);

  const nextSlide = useCallback(() => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const toggleLike = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setLikedItems((prev) => {
      const isCurrentlyLiked = !!prev[id];
      const updated = { ...prev, [id]: !isCurrentlyLiked };
      setLikeCounts((counts) => {
        const val = counts[id];
        const currentNum = typeof val === "number" ? val : (parseInt(String(val), 10) || 0);
        return {
          ...counts,
          [id]: currentNum + (isCurrentlyLiked ? -1 : 1)
        };
      });
      return updated;
    });
  };

  // Touch handlers for 3D slider swipe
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
    <section id="recipes" className="relative bg-background py-[var(--section-space)] text-foreground overflow-hidden">
      <div className="w-[var(--container)] mx-auto relative z-10">
        
        {/* Section Header & View Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12 gap-6">
          <div>
            {label && (
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2">
                {label}
              </p>
            )}
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-primary max-w-2xl">
              {title}
            </h2>
          </div>

          {/* Controls: View Switcher (Slide / Grid) */}
          <div className="flex items-center gap-3">
            <div className="bg-tint-1 border border-border p-1 rounded-[var(--radius-button)] flex items-center shadow-sm">
              <button
                onClick={() => setViewMode("slide")}
                aria-label="3D Slide View"
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-[var(--radius-button)] font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  viewMode === "slide"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>3D Deck</span>
              </button>
              <button
                onClick={() => setViewMode("grid")}
                aria-label="Grid View"
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-[var(--radius-button)] font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Grid View</span>
              </button>
            </div>
          </div>
        </div>

        {/* Category Navigation Pills removed as requested */}

        {/* ================= MODE 1: 3D SLIDE CAROUSEL ================= */}
        {viewMode === "slide" && total > 0 && (
          <div className="relative bg-tint-1/40 border border-border rounded-[var(--radius-card)] p-4 sm:p-8 md:p-12 overflow-hidden shadow-sm">
            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

            {/* 3D Stage Container */}
            <div
              className="relative min-h-[440px] sm:min-h-[500px] md:min-h-[560px] flex items-center justify-center [perspective:1200px]"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="relative w-full max-w-[280px] sm:max-w-xs md:max-w-sm aspect-[9/16] flex items-center justify-center">
                {filteredItems.map((item, index) => {
                  let diff = index - activeIndex;
                  if (diff > total / 2) diff -= total;
                  if (diff < -total / 2) diff += total;

                  const isCenter = diff === 0;

                  return (
                    <motion.div
                      key={item.id}
                      onClick={() => {
                        if (isCenter) {
                          setSelectedModalItem(item);
                        } else {
                          setActiveIndex(index);
                        }
                      }}
                      animate={{
                        x: `${diff * 60}%`,
                        scale: isCenter ? 1 : Math.max(0.72, 1 - Math.abs(diff) * 0.16),
                        rotateY: diff * -18,
                        z: isCenter ? 0 : -Math.abs(diff) * 120,
                        opacity: Math.max(0.25, 1 - Math.abs(diff) * 0.35)
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 240,
                        damping: 24
                      }}
                      style={{
                        zIndex: 30 - Math.abs(diff) * 10,
                        transformStyle: "preserve-3d"
                      }}
                      className={`absolute inset-0 cursor-pointer rounded-[var(--radius-card)] overflow-hidden border flex flex-col bg-background shadow-lg transition-all duration-300 ${
                        isCenter
                          ? "ring-2 ring-primary/40 border-primary shadow-2xl"
                          : "border-border/80 hover:border-primary/40"
                      }`}
                    >
                      {/* Image Frame */}
                      <div className="relative aspect-[9/16] w-full overflow-hidden bg-muted group">
                        <Media
                          src={item.imageSrc || item.videoSrc}
                          alt={item.imageAlt}
                          className="size-full object-cover transition-transform duration-700 hover:scale-105"
                        />

                        {/* Top Badges */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-auto">
                          {item.brandPartner ? (
                            <span className="bg-background/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-border font-mono text-[10px] uppercase tracking-wider text-primary font-medium flex items-center gap-1 shadow-sm">
                              <Sparkles className="w-3 h-3 text-primary" /> {item.brandPartner}
                            </span>
                          ) : (
                            <span className="bg-background/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-border font-mono text-[10px] uppercase tracking-wider text-muted-foreground shadow-sm">
                              {item.categoryLabel}
                            </span>
                          )}

                          {/* Heart Like Button */}
                          <button
                            onClick={(e) => toggleLike(e, item.id)}
                            aria-label="Like recipe"
                            className={`p-2 rounded-full border backdrop-blur-md transition-all shadow-sm cursor-pointer ${
                              likedItems[item.id]
                                ? "bg-primary text-primary-foreground border-primary scale-110"
                                : "bg-background/80 text-primary border-border hover:bg-background"
                            }`}
                          >
                            <Heart className={`w-3.5 h-3.5 ${likedItems[item.id] ? "fill-primary-foreground" : "fill-primary/20"}`} />
                          </button>
                        </div>

                        {/* Overlay Gradient with Quick View prompt on Center card */}
                        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent flex flex-col justify-end p-4 sm:p-5">
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2 font-mono text-[10px] uppercase text-muted-foreground tracking-wider">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" /> {item.prepTime}
                              </span>
                              <span></span>
                              <span className="flex items-center gap-1">
                                <Heart className="w-3 h-3 text-primary fill-primary/30" /> {likeCounts[item.id]}
                              </span>
                            </div>

                            <h3 className="font-[family-name:var(--font-heading)] text-base sm:text-lg leading-snug text-primary font-semibold line-clamp-2">
                              {item.title}
                            </h3>

                            {isCenter && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedModalItem(item);
                                }}
                                className="mt-2 w-full py-2 px-3 rounded-[var(--radius-button)] bg-primary text-primary-foreground font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-sm hover:opacity-90 transition-opacity cursor-pointer"
                              >
                                <Maximize2 className="w-3.5 h-3.5" />
                                <span>VIEW PROJECT</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Slider Navigation Controls */}
            <div className="relative z-30 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-border/50">
              <div className="flex items-center gap-3">
                <button
                  onClick={prevSlide}
                  aria-label="Previous recipe"
                  className="w-11 h-11 rounded-full border border-border bg-background hover:bg-primary hover:text-primary-foreground text-primary shadow-sm hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextSlide}
                  aria-label="Next recipe"
                  className="w-11 h-11 rounded-full border border-border bg-background hover:bg-primary hover:text-primary-foreground text-primary shadow-sm hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Indicator Dots */}
              <div className="flex items-center gap-2">
                {filteredItems.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeIndex
                        ? "w-8 bg-primary"
                        : "w-2.5 bg-border hover:bg-primary/50"
                    }`}
                  />
                ))}
              </div>

              <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
                {activeIndex + 1} / {total}
              </span>
            </div>
          </div>
        )}

        {/* ================= MODE 2: INTERACTIVE GRID GALLERY ================= */}
        {viewMode === "grid" && (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  onClick={() => setSelectedModalItem(item)}
                  className="group relative bg-tint-1 border border-border rounded-[var(--radius-card)] overflow-hidden flex flex-col shadow-sm hover:shadow-md hover:border-primary/50 transition-all cursor-pointer"
                >
                  {/* Aspect 9:16 Frame */}
                  <div className="relative aspect-[9/16] w-full overflow-hidden bg-muted">
                    <Media
                      src={item.imageSrc || item.videoSrc}
                      alt={item.imageAlt}
                      className="size-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                      {item.brandPartner ? (
                        <span className="bg-background/90 backdrop-blur-md px-3 py-1 rounded-full border border-border font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary font-medium flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-primary" /> {item.brandPartner}
                        </span>
                      ) : (
                        <span className="bg-background/90 backdrop-blur-md px-3 py-1 rounded-full border border-border font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                          {item.categoryLabel}
                        </span>
                      )}

                      <button
                        onClick={(e) => toggleLike(e, item.id)}
                        aria-label="Like recipe"
                        className={`p-2 rounded-full border backdrop-blur-md transition-all shadow-sm cursor-pointer ${
                          likedItems[item.id]
                            ? "bg-primary text-primary-foreground border-primary scale-105"
                            : "bg-background/80 text-primary border-border hover:bg-background"
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${likedItems[item.id] ? "fill-primary-foreground" : "fill-primary/20"}`} />
                      </button>
                    </div>

                    {/* Hover Quick View overlay */}
                    <div className="absolute inset-0 bg-background/60 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                      <span className="bg-primary text-primary-foreground px-4 py-2 rounded-[var(--radius-button)] font-mono text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Inspect Recipe</span>
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 flex flex-col justify-between flex-grow space-y-3">
                    <div>
                      <div className="flex items-center justify-between font-mono text-xs text-muted-foreground uppercase tracking-wider mb-1">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {item.prepTime}
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="w-3.5 h-3.5 text-primary fill-primary/30" /> {likeCounts[item.id]}
                        </span>
                      </div>

                      <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[var(--heading-leading)] text-primary mt-1 group-hover:text-primary/80 transition-colors">
                        {item.title}
                      </h3>
                    </div>

                    {item.dietary.filter(Boolean).length > 0 && (
                      <div className="pt-3 border-t border-border/50 flex flex-wrap gap-1.5">
                        {item.dietary.filter(Boolean).slice(0, 2).map((tag, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded-full bg-background border border-border/70 font-mono text-[10px] uppercase text-muted-foreground tracking-wider"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Empty state fallback if no items match filter */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16 bg-tint-1 border border-border rounded-[var(--radius-card)] p-8">
            <Utensils className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-60" />
            <p className="font-mono text-sm uppercase text-muted-foreground tracking-wider">
              No recipes found in this category.
            </p>
            <button
              onClick={() => setSelectedCategory("all")}
              className="mt-4 px-4 py-2 rounded-[var(--radius-button)] bg-primary text-primary-foreground font-mono text-xs uppercase tracking-wider cursor-pointer"
            >
              View All Recipes
            </button>
          </div>
        )}
      </div>

      {/* ================= LIGHTBOX / QUICK VIEW MODAL ================= */}
      <AnimatePresence>
        {selectedModalItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedModalItem(null)}
              className="fixed inset-0 bg-background/80 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="relative w-full max-w-3xl bg-background border border-border rounded-[var(--radius-card)] shadow-2xl overflow-hidden z-10 my-auto grid grid-cols-1 md:grid-cols-2 max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedModalItem(null)}
                aria-label="Close details modal"
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-background/80 backdrop-blur-md border border-border text-primary hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center cursor-pointer shadow-sm"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Image Column */}
              <div className="relative aspect-[9/16] md:aspect-auto w-full h-full min-h-[260px] max-h-[380px] md:max-h-full bg-muted overflow-hidden">
                <Media
                  src={selectedModalItem.imageSrc || selectedModalItem.videoSrc}
                  alt={selectedModalItem.imageAlt}
                  className="size-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent md:hidden" />
              </div>

              {/* Modal Content Column */}
              <div className="p-6 sm:p-8 flex flex-col justify-between overflow-y-auto space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-primary" />
                      {selectedModalItem.categoryLabel}
                    </span>

                    <button
                      onClick={(e) => toggleLike(e, selectedModalItem.id)}
                      className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-mono transition-all cursor-pointer ${
                        likedItems[selectedModalItem.id]
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-tint-1 text-primary border-border hover:bg-background"
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${likedItems[selectedModalItem.id] ? "fill-primary-foreground" : "fill-primary/20"}`} />
                      <span>{likeCounts[selectedModalItem.id]}</span>
                    </button>
                  </div>

                  <h3 className="font-[family-name:var(--font-heading)] text-xl sm:text-2xl leading-tight text-primary font-semibold">
                    {selectedModalItem.title}
                  </h3>

                  <p className="font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {selectedModalItem.description}
                  </p>

                  {/* Highlights / Dietary Tags */}
                  {selectedModalItem.dietary.filter(Boolean).length > 0 && (
                    <div className="pt-2 space-y-2">
                      <span className="font-mono text-xs uppercase tracking-wider text-foreground font-semibold block">
                        
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {selectedModalItem.dietary.filter(Boolean).map((tag, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-tint-1 border border-border font-mono text-xs text-foreground"
                          >
                            <CheckCircle2 className="w-3 h-3 text-primary" />
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Action */}
                <div className="pt-4 border-t border-border/60 flex flex-col sm:flex-row items-center gap-3">
                  <a
                    href="#contact"
                    onClick={() => setSelectedModalItem(null)}
                    className="w-full btn-primary py-3 px-4 rounded-[var(--radius-button)] font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm text-center"
                  >
                    <span></span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
