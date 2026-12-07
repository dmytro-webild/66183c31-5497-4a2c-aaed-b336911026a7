import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Media from "@/components/kit/Media";
import { Sparkles, Utensils, Heart } from "lucide-react";

export type RecipePortfolioItem = {
  id: string;
  title: string;
  category: "all" | "smoothies" | "breakfast" | "bowls" | "desserts";
  categoryLabel: string;
  imageSrc: string;
  imageAlt: string;
  brandPartner?: string;
};

const PORTFOLIO_ITEMS: RecipePortfolioItem[] = [
  {
    id: "r1",
    title: "Golden Mango Turmeric Smoothie Jar",
    category: "smoothies",
    categoryLabel: "Smoothie Bowl",
    imageSrc: "https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg?auto=compress&cs=tinysrgb&w=900&h=1600&fit=crop",
    imageAlt: "Golden Mango Turmeric Smoothie Jar in vertical 9:16 ratio",
    brandPartner: "Nutiva"
  },
  {
    id: "r2",
    title: "Smashed Avocado & Radish Tartine",
    category: "breakfast",
    categoryLabel: "Breakfast & Toast",
    imageSrc: "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=900&h=1600&fit=crop",
    imageAlt: "Avocado toast in vertical 9:16 ratio",
    brandPartner: "Simple Mills"
  },
  {
    id: "r3",
    title: "Iced Ceremonial Matcha Oat Latte",
    category: "smoothies",
    categoryLabel: "Beverage Styling",
    imageSrc: "https://images.pexels.com/photos/1813466/pexels-photo-1813466.jpeg?auto=compress&cs=tinysrgb&w=900&h=1600&fit=crop",
    imageAlt: "Iced ceremonial matcha oat latte 9:16",
    brandPartner: "Oatly"
  },
  {
    id: "r4",
    title: "Dragonfruit Acai Energy Bowl",
    category: "bowls",
    categoryLabel: "Superfood Bowl",
    imageSrc: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=900&h=1600&fit=crop",
    imageAlt: "Dragonfruit acai bowl vertical photo",
    brandPartner: "Sambazon"
  },
  {
    id: "r5",
    title: "Green Goddess Roasted Quinoa Bowl",
    category: "bowls",
    categoryLabel: "Nourish Bowl",
    imageSrc: "https://images.pexels.com/photos/1640770/pexels-photo-1640770.jpeg?auto=compress&cs=tinysrgb&w=900&h=1600&fit=crop",
    imageAlt: "Green Goddess Roasted Quinoa Bowl in 9:16 ratio",
    brandPartner: "Primal Kitchen"
  },
  {
    id: "r6",
    title: "Raw Citrus Berry Summer Tart",
    category: "desserts",
    categoryLabel: "Raw Dessert",
    imageSrc: "https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=900&h=1600&fit=crop",
    imageAlt: "Raw citrus berry tart vertical styling",
    brandPartner: "Hu Kitchen"
  }
];

type RecipePortfolioGalleryProps = {
  label?: string;
  title?: string;
};

export default function RecipePortfolioGallery({
  label = "/Recipe Portfolio & Culinary Styling",
  title = "Editorial Food Photography & Recipe Development"
}: RecipePortfolioGalleryProps) {
  const [filter, setFilter] = useState<"all" | "smoothies" | "breakfast" | "bowls" | "desserts">("all");

  const filteredItems = filter === "all" ? PORTFOLIO_ITEMS : PORTFOLIO_ITEMS.filter((item) => item.category === filter);

  return (
    <section id="recipes" className="relative bg-background py-[var(--section-space)] text-foreground">
      <div className="w-[var(--container)] mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2">
              {label}
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-primary max-w-2xl">
              {title}
            </h2>
          </div>

          {/* Filter Tags */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "all", label: "All Works" },
              { id: "smoothies", label: "Smoothies & Drinks" },
              { id: "breakfast", label: "Breakfast" },
              { id: "bowls", label: "Bowls" },
              { id: "desserts", label: "Desserts" }
            ].map((tag) => (
              <button
                key={tag.id}
                onClick={() => setFilter(tag.id as RecipePortfolioItem["category"])}
                className={`px-4 py-2 rounded-full font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-colors ${
                  filter === tag.id
                    ? "bg-primary text-primary-foreground font-medium"
                    : "bg-tint-1 text-muted-foreground border border-border hover:bg-background"
                }`}
              >
                {tag.label}
              </button>
            ))}
          </div>
        </div>

        {/* 9:16 Vertical Image Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group relative bg-tint-1 border border-border rounded-[var(--radius-card)] overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow"
              >
                {/* STRICT 9:16 Vertical Image Container */}
                <div className="relative aspect-[9/16] w-full overflow-hidden bg-muted">
                  <Media
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    className="size-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {item.brandPartner && (
                    <div className="absolute top-3 left-3 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full border border-border font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary font-medium flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-primary" /> {item.brandPartner}
                    </div>
                  )}
                  <div className="absolute top-3 right-3 bg-background/80 backdrop-blur-sm p-1.5 rounded-full border border-border text-primary">
                    <Heart className="w-4 h-4 fill-primary/20" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col justify-between flex-grow space-y-3">
                  <div>
                    <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                      {item.categoryLabel}
                    </span>
                    <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-primary mt-1 group-hover:text-primary/80 transition-colors">
                      {item.title}
                    </h3>
                  </div>

                  <div className="pt-2 border-t border-border/50 flex items-center justify-between font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Utensils className="w-3.5 h-3.5" /> Vertical 9:16
                    </span>
                    <a href="#contact" className="btn-link">
                      Inquire Reel
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
