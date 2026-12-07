import { motion } from "motion/react";
import { Sparkles, CheckCircle, ExternalLink } from "lucide-react";

export type BrandLogo = {
  id: string;
  name: string;
  category: string;
  badge?: string;
};

const BRANDS_LIST: BrandLogo[] = [
  { id: "b1", name: "OATLY", category: "Plant Milk & Creamers", badge: "Video Reels" },
  { id: "b2", name: "VITAMIX", category: "Kitchen Appliances", badge: "Recipe Dev" },
  { id: "b3", name: "NUTIVA", category: "Organic Superfoods", badge: "Brand Shoot" },
  { id: "b4", name: "WHOLE FOODS", category: "Organic Retailer", badge: "Campaign" },
  { id: "b5", name: "PRIMAL KITCHEN", category: "Avocado Dressings", badge: "Sponsored" },
  { id: "b6", name: "SIETE FOODS", category: "Grain-Free Snacks", badge: "UGC Reel" },
  { id: "b7", name: "CHOBANI", category: "Plant Yogurt", badge: "Recipe Dev" },
  { id: "b8", name: "CALM", category: "Wellness & Lifestyle", badge: "Ambassador" },
  { id: "b9", name: "LESSEREVIL", category: "Organic Popcorn", badge: "TikTok Reel" },
  { id: "b10", name: "BUTCHERBOX", category: "Grass-Fed Meats", badge: "Recipe Shoot" },
  { id: "b11", name: "HU KITCHEN", category: "Organic Dark Chocolate", badge: "Dessert Styling" },
  { id: "b12", name: "LIQUID I.V.", category: "Hydration Multiplier", badge: "Video Campaign" },
  { id: "b13", name: "SIMPLE MILLS", category: "Almond Flour Baking", badge: "Recipe Dev" },
  { id: "b14", name: "ORGANIC VALLEY", category: "Grass-Fed Organic", badge: "Social Content" },
  { id: "b15", name: "BEYOND MEAT", category: "Plant Protein", badge: "Recipe Reel" },
  { id: "b16", name: "DAILY HARVEST", category: "Organic Smoothie Bowls", badge: "Food Styling" }
];

type BrandsLogoGridProps = {
  label?: string;
  title?: string;
  subtitle?: string;
  brands?: BrandLogo[];
};

export default function BrandsLogoGrid({
  label = "/Brand Partnerships & Collaborations",
  title = "Brands I've Worked With",
  subtitle = "Trusted by 16+ industry-leading healthy food, organic grocery, and wellness brands for high-converting social campaigns.",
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

        {/* Partnership Callout Footer */}
        <div className="mt-12 p-8 bg-background border border-border rounded-[var(--radius-card)] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-tint-1 border border-border flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-primary">
                Want to feature your brand in Kathy's kitchen?
              </h3>
              <p className="text-[length:var(--text-body)] text-muted-foreground">
                Inquire now for upcoming campaign slots, sponsored reels, and recipe dev packages.
              </p>
            </div>
          </div>
          <a href="#contact" className="btn-primary shrink-0">
            <p className="btn-label inline-flex items-center gap-1">
              Request Media Kit <ExternalLink className="w-4 h-4 ml-1" />
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}
