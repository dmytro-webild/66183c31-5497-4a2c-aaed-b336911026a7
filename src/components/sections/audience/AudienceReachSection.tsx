import { motion } from "motion/react";
import ToastedSticker from "@/components/kit/ToastedSticker";
import { Users, Heart, Globe2, TrendingUp, Sparkles, PieChart, ShieldCheck } from "lucide-react";

type AudienceReachSectionProps = {
  label?: string;
  title?: string;
  instagramFollowers?: string;
  femaleAudiencePercentage?: string;
  mainAgeRange?: string;
  usAudiencePercentage?: string;
  accountsReached?: string;
};

export default function AudienceReachSection({
  label = "/Demographics & Social Analytics",
  title = "Audience Insights & Creator Reach",
  instagramFollowers = "150,000+",
  femaleAudiencePercentage = "78%",
  mainAgeRange = "24 – 38 yrs",
  usAudiencePercentage = "82%",
  accountsReached = "1,200,000+"
}: AudienceReachSectionProps) {
  return (
    <section id="audience" className="relative bg-background py-[var(--section-space)] text-foreground overflow-hidden">
      <div className="w-[var(--container)] mx-auto relative">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-3">
            {label}
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-primary">
            {title}
          </h2>
        </div>

        {/* Decorative Stickers */}
        <div className="absolute top-0 right-4 z-20 pointer-events-none hidden lg:block">
          <ToastedSticker text="Verified Analytics" glyph="star" className="size-24" />
        </div>

        {/* Stat Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 relative">
          
          {/* Card 1: Instagram Followers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-6 lg:col-span-4 bg-tint-1 border border-border rounded-[var(--radius-card)] p-6 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] bg-background px-3 py-1 rounded-full border border-border text-muted-foreground">
                @kathyfitandwell
              </span>
            </div>

            <div>
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-1">
                Instagram Followers
              </p>
              <h3 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl font-black text-primary group-hover:scale-105 transition-transform origin-left">
                {instagramFollowers}
              </h3>
              <p className="text-[length:var(--text-small)] text-muted-foreground mt-3">
                Highly engaged health-conscious food lovers and wellness enthusiasts.
              </p>
            </div>
            
            <div className="mt-6 pt-3 border-t border-border/60 flex items-center justify-between font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary">
              <span className="inline-flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> 9.4% Engagement Rate
              </span>
            </div>
          </motion.div>

          {/* Card 2: Monthly Accounts Reached */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-6 lg:col-span-4 bg-tint-1 border border-border rounded-[var(--radius-card)] p-6 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] bg-primary text-primary-foreground px-3 py-1 rounded-full font-semibold">
                Viral Reach
              </span>
            </div>

            <div>
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-1">
                Monthly Accounts Reached
              </p>
              <h3 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl font-black text-primary group-hover:scale-105 transition-transform origin-left">
                {accountsReached}
              </h3>
              <p className="text-[length:var(--text-small)] text-muted-foreground mt-3">
                Organic non-follower discovery driven by short-form recipe reels and food trends.
              </p>
            </div>

            <div className="mt-6 pt-3 border-t border-border/60 flex items-center justify-between font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary">
              <span className="inline-flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> 3.4M Impression Vol/Mo
              </span>
            </div>
          </motion.div>

          {/* Card 3: Female Audience Percentage */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-6 lg:col-span-4 bg-tint-1 border border-border rounded-[var(--radius-card)] p-6 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary" />
              </div>
              <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] bg-background px-3 py-1 rounded-full border border-border text-muted-foreground">
                Core Gender
              </span>
            </div>

            <div>
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-1">
                Female Audience
              </p>
              <div className="flex items-baseline gap-3">
                <h3 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl font-black text-primary group-hover:scale-105 transition-transform origin-left">
                  {femaleAudiencePercentage}
                </h3>
              </div>
              <div className="w-full bg-background h-2 rounded-full mt-3 overflow-hidden border border-border">
                <div className="bg-primary h-full rounded-full" style={{ width: femaleAudiencePercentage }} />
              </div>
              <p className="text-[length:var(--text-small)] text-muted-foreground mt-3">
                Primary decision makers for household groceries, organic foods, and kitchen decor.
              </p>
            </div>

            <div className="mt-6 pt-3 border-t border-border/60 flex items-center justify-between font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary">
              <span className="inline-flex items-center gap-1">
                <PieChart className="w-3.5 h-3.5" /> High Purchasing Power
              </span>
            </div>
          </motion.div>

          {/* Card 4: Main Audience Age Range */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="md:col-span-6 lg:col-span-6 bg-tint-1 border border-border rounded-[var(--radius-card)] p-6 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-primary" />
              </div>
              <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] bg-background px-3 py-1 rounded-full border border-border text-muted-foreground">
                Demographic
              </span>
            </div>

            <div>
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-1">
                Main Audience Age Range
              </p>
              <h3 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl font-black text-primary group-hover:scale-105 transition-transform origin-left">
                {mainAgeRange}
              </h3>
              <p className="text-[length:var(--text-small)] text-muted-foreground mt-3">
                Millennial and Gen-Z health-conscious consumers actively seeking daily recipe inspiration.
              </p>
            </div>

            <div className="mt-6 pt-3 border-t border-border/60 flex flex-wrap items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              <span className="bg-background px-2.5 py-1 rounded border border-border text-primary font-semibold">25–34: 58%</span>
              <span className="bg-background px-2.5 py-1 rounded border border-border">18–24: 24%</span>
              <span className="bg-background px-2.5 py-1 rounded border border-border">35–44: 18%</span>
            </div>
          </motion.div>

          {/* Card 5: US Audience Percentage */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="md:col-span-12 lg:col-span-6 bg-tint-1 border border-border rounded-[var(--radius-card)] p-6 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center">
                <Globe2 className="w-5 h-5 text-primary" />
              </div>
              <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] bg-background px-3 py-1 rounded-full border border-border text-muted-foreground">
                Top Location
              </span>
            </div>

            <div>
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-1">
                US Audience Percentage
              </p>
              <h3 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl font-black text-primary group-hover:scale-105 transition-transform origin-left">
                {usAudiencePercentage}
              </h3>
              <div className="w-full bg-background h-2 rounded-full mt-3 overflow-hidden border border-border">
                <div className="bg-primary h-full rounded-full" style={{ width: usAudiencePercentage }} />
              </div>
              <p className="text-[length:var(--text-small)] text-muted-foreground mt-3">
                Top metropolitan markets include Los Angeles, New York City, San Francisco, Chicago, and Austin.
              </p>
            </div>

            <div className="mt-6 pt-3 border-t border-border/60 flex flex-wrap items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              <span className="bg-background px-2.5 py-1 rounded border border-border text-primary font-semibold">United States: 82%</span>
              <span className="bg-background px-2.5 py-1 rounded border border-border">Canada: 8%</span>
              <span className="bg-background px-2.5 py-1 rounded border border-border">UK & EU: 10%</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
