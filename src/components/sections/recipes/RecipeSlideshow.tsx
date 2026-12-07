import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Media from "@/components/kit/Media";
import ToastedSticker from "@/components/kit/ToastedSticker";
import { ChevronLeft, ChevronRight, Clock, Sparkles } from "lucide-react";

export type RecipeItem = {
  id: string;
  title: string;
  category: string;
  prepTime: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  tag?: string;
};

const DEFAULT_RECIPES: RecipeItem[] = [
  {
    id: "1",
    title: "Golden Turmeric & Passionfruit Smoothie",
    category: "Breakfast & Drinks",
    prepTime: "5 mins",
    description: "Creamy tropical smoothie packed with anti-inflammatory turmeric, ginger, organic coconut yogurt, and passionfruit.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796667855113-kodkn01t.jpg",
    imageAlt: "Iced Passion fruit glass",
    tag: "Viral Recipe Reel"
  },
  {
    id: "2",
    title: "Crispy Seeded Avocado Toast with Microgreens",
    category: "Plant-Based",
    prepTime: "10 mins",
    description: "Sourdough toast topped with smashed avocado, toasted hemp seeds, radishes, and lemon zest olive oil drizzle.",
    imageSrc: "https://img.b2bpic.net/free-photo/avocado-open-toast-with-avocado-slices-lemon-flax-seeds-sesame-seeds-black-bread-slices-top-view_2831-799.jpg",
    imageAlt: "Avocado open toast with avocado slices, lemon, flax seeds, sesame seeds, black bread slices, top view",
    tag: "Brand Shoot"
  },
  {
    id: "3",
    title: "Creamy Iced Matcha Oat Milk Latte",
    category: "Wellness Beverages",
    prepTime: "3 mins",
    description: "Ceremonial grade matcha whisked to perfection over house-made vanilla oat milk and ice.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796654505840-q6b2hpq6.jpg",
    imageAlt: "Green matcha tea still life",
    tag: "Oatly Collab"
  },
  {
    id: "4",
    title: "Wild Berry Antioxidant Acai Bowl",
    category: "Healthy Bowls",
    prepTime: "8 mins",
    description: "Thick organic acai base layered with fresh dragonfruit, blueberries, almond butter, and cocoa nibs.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796667897578-2ax4vdjh.jpg",
    imageAlt: "Ceramic bowl of delicious acai brazilian dessert",
    tag: "Recipe Dev"
  },
  {
    id: "5",
    title: "Green Goddess Nourish Buddha Bowl",
    category: "Quick Lunches",
    prepTime: "15 mins",
    description: "Warm quinoa, roasted sweet potatoes, crispy chickpeas, and avocado tossed in green goddess herb dressing.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796667826367-oil1ed7m.jpg",
    imageAlt: "Wooden bowl with salad",
    tag: "Featured"
  }
];

type RecipeSlideshowProps = {
  label?: string;
  title?: string;
  recipes?: RecipeItem[];
};

export default function RecipeSlideshow({
  label = "/Featured Recipes",
  title = "Signature Recipe Slideshow & Food Styling",
  recipes = DEFAULT_RECIPES
}: RecipeSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const reduce = useReducedMotion();

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % recipes.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + recipes.length) % recipes.length);
  };

  useEffect(() => {
    if (reduce) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % recipes.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [recipes.length, reduce]);

  const current = recipes[currentIndex];

  return (
    <section id="recipe-slideshow" className="relative bg-background py-[var(--section-space)] text-foreground overflow-hidden">
      <div className="w-[var(--container)] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2">
              {label}
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-primary max-w-2xl">
              {title}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={prevSlide}
              aria-label="Previous recipe slide"
              className="w-11 h-11 rounded-full border border-border flex items-center justify-center hover:bg-tint-1 transition-colors text-primary"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next recipe slide"
              className="w-11 h-11 rounded-full border border-border flex items-center justify-center hover:bg-tint-1 transition-colors text-primary"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Slideshow Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-tint-1 border border-border rounded-[var(--radius-card)] p-6 md:p-10 relative">
          
          {/* Vertical 9:16 Image Showcase Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[9/16] w-full max-w-[360px] mx-auto rounded-[var(--radius-image)] overflow-hidden border border-border shadow-sm">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 size-full"
                >
                  <Media
                    src={current.imageSrc}
                    alt={current.imageAlt}
                    className="size-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              {current.tag && (
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-primary text-primary-foreground font-mono text-[length:var(--text-label)] px-3 py-1.5 rounded-full uppercase tracking-[var(--label-tracking)] font-medium inline-flex items-center gap-1.5 shadow">
                    <Sparkles className="w-3.5 h-3.5" />
                    {current.tag}
                  </span>
                </div>
              )}
            </div>
            {/* Decorative Sticker */}
            <div className="absolute -bottom-4 -right-2 z-20 pointer-events-none hidden sm:block">
              <ToastedSticker text="9:16 vertical" glyph="star" className="size-20" />
            </div>
          </div>

          {/* Details & Copy Column */}
          <div className="lg:col-span-7 flex flex-col justify-center gap-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-4 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  <span className="bg-background px-3 py-1 rounded-md border border-border text-foreground">
                    {current.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {current.prepTime}
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-primary">
                  {current.title}
                </h3>

                <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
                  {current.description}
                </p>

                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <a
                    href="#contact"
                    className="btn-primary"
                  >
                    <p className="btn-label">Request Full Recipe / Content Pack</p>
                  </a>
                  <a
                    href="https://instagram.com/kathyfitandwell"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <p className="btn-label">Watch Reel on Instagram</p>
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Pagination Indicators */}
            <div className="flex items-center gap-2 pt-6 border-t border-border/50">
              {recipes.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? "w-8 bg-primary"
                      : "w-2.5 bg-border hover:bg-primary/50"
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
