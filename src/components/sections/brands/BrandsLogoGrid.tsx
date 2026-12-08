import { motion } from "motion/react";
import { CheckCircle } from "lucide-react";

export type BrandLogo = {
  id: string;
  name: string;
  category: string;
  badge?: string;
};

const BRANDS_LIST: BrandLogo[] = [
  { id: "b1", name: "LEVELS", category: "GRASS-FED PROTEIN", badge: "Video Reels" },
  { id: "b2", name: "PIQUE", category: "MATCHA & WELLNESS TEAS", badge: "Recipe Dev" },
  { id: "b3", name: "TAKEYA", category: "HYDRATION & DRINKWARE", badge: "Brand Shoot" },
  { id: "b4", name: "NOUNOS", category: "GREEK YOGURT & DAIRY", badge: "Campaign" },
  { id: "b5", name: "UNICORN SUPERFOODS", category: "SUPERFOOD POWDERS AND BLENDS", badge: "Sponsored" },
  { id: "b6", name: "GOOD GOOD", category: "NO-ADDED-SUGAR SPREADS", badge: "UGC Reel" },
  { id: "b7", name: "TOSSWARE", category: "REUSABLE DRINKWARE", badge: "Recipe Dev" },
  { id: "b8", name: "NAKED NUTRITION", category: "PROTEIN AND NUTRITION", badge: "Ambassador" },
  { id: "b9", name: "KALONA SUPERNATURAL", category: "ORGANIC DAIRY", badge: "TikTok Reel" },
  { id: "b10", name: "RECIME", category: "RECIPE & MEAL PLANNING APP", badge: "Recipe Shoot" },
  { id: "b11", name: "ZWILLING", category: "PREMIUM KITCHENWARE", badge: "Dessert Styling" },
  { id: "b12", name: "5-HOUR ENERGY", category: "ENERGY & WELLNESS", badge: "Video Campaign" },
  { id: "b13", name: "CHICHI", category: "PLANT-BASED BREAKFAST", badge: "Recipe Dev" },
  { id: "b14", name: "HARMLESS HARVEST", category: "ORGANIC COCONUT WATER", badge: "Social Content" },
  { id: "b15", name: "CANOLY", category: "KITCHEN APPLIANCES AND JUICERS", badge: "Recipe Reel" },
  { id: "b16", name: "ARTISANA ", category: "ORGANIC NUT BUTTERS AND SPREADS", badge: "Food Styling" }
];

type BrandsLogoGridProps = {
  label?: string;
  title?: string;
  subtitle?: string;
  brands?: BrandLogo[];
};

export default function BrandsLogoGrid({
  label = "",
  title = "Brands I've Worked With",
  subtitle = "",
  brands = BRANDS_LIST
}: BrandsLogoGridProps) {
  return (
    <section id="brands" className="relative bg-tint-1 py-[var(--section-space)] text-foreground border-y border-border">
      <div className="w-[var(--container)] mx-auto">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 text-center mx-auto">
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-3">
            {label}
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-primary mb-4">
            {title}
          </h2>
          <p className="text-[length:var(--text-body-lg)] text-muted-foreground">
            {subtitle}
          </p>
        </div>

        {/* 16 Brand Logo Clean Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
          {brands.map((brand, i) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
              whileHover={{ scale: 1.03, y: -4 }}
              className="group bg-background border border-border rounded-[var(--radius-card)] p-6 flex flex-col items-center justify-between text-center min-h-[140px] shadow-sm hover:shadow-md hover:border-primary/50 transition-all relative"
            >
              {/* Brand Logo Stylized Title */}
              <div className="my-auto py-2">
                <span className="font-[family-name:var(--font-heading)] text-xl sm:text-2xl font-black tracking-wider text-primary group-hover:scale-105 transition-transform block">
                  {brand.name}
                </span>
                <span className="font-mono text-[length:var(--text-small)] uppercase tracking-[var(--label-tracking)] text-muted-foreground block mt-1">
                  {brand.category}
                </span>
              </div>

              {/* Tag / Badge */}
              {brand.badge && (
                <div className="mt-2">
                  <span className="bg-tint-1 border border-border text-primary font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] px-2.5 py-1 rounded-full inline-flex items-center gap-1 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <CheckCircle className="w-3 h-3" />
                    {brand.badge}
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
