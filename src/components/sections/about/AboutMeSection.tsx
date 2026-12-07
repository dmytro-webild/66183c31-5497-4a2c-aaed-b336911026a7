import { motion } from "motion/react";
import Media from "@/components/kit/Media";
import ToastedSticker from "@/components/kit/ToastedSticker";
import { Instagram, Mail, MapPin, Sparkles, Utensils } from "lucide-react";

type AboutMeSectionProps = {
  label?: string;
  title?: string;
  bioParagraph?: string;
  leftImageSrc?: string;
  leftImageAlt?: string;
  rightImageSrc?: string;
  rightImageAlt?: string;
  instagramHandle?: string;
  email?: string;
  location?: string;
};

export default function AboutMeSection({
  label = "/About Kathy",
  title = "Hi! I'm Kathy — Healthy Food Content Creator & Recipe Developer",
  bioParagraph = "Based in sunny Los Angeles, I specialize in crafting vibrant, wholesome plant-forward recipes, editorial food photography, and high-converting short-form video reels for leading food & wellness brands. My goal is to make healthy eating feel effortless, joyful, and visually irresistible. With over 150K dedicated health-conscious followers across social media, I partner with forward-thinking food brands to turn everyday ingredients into mouth-watering visual stories and authentic brand experiences.",
  leftImageSrc = "https://images.pexels.com/photos/3771106/pexels-photo-3771106.jpeg?auto=compress&cs=tinysrgb&w=900&h=1600&fit=crop",
  leftImageAlt = "Kathy cooking in the kitchen holding fresh healthy salad ingredient in 9:16 vertical portrait",
  rightImageSrc = "https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=900&h=1600&fit=crop",
  rightImageAlt = "Kathy setting up editorial food photography shoot in 9:16 vertical portrait",
  instagramHandle = "@kathyfitandwell",
  email = "hello@kathyfitandwell.com",
  location = "Los Angeles, CA"
}: AboutMeSectionProps) {
  return (
    <section id="about" className="relative bg-background py-[var(--section-space)] text-foreground overflow-hidden">
      <div className="w-[var(--container)] mx-auto">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-3">
            {label}
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-primary">
            {title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Side-by-Side TWO Vertical 9:16 Pictures */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6 relative">
            
            {/* Left 9:16 Image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative aspect-[9/16] rounded-[var(--radius-image)] overflow-hidden border border-border shadow-sm"
            >
              <Media
                src={leftImageSrc}
                alt={leftImageAlt}
                className="size-full object-cover"
              />
              <div className="absolute bottom-3 left-3 right-3 bg-background/90 backdrop-blur-sm p-2 rounded-lg border border-border text-center">
                <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary font-medium flex items-center justify-center gap-1">
                  <Utensils className="w-3.5 h-3.5 text-primary" /> Recipe Styling
                </p>
              </div>
            </motion.div>

            {/* Right 9:16 Image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative aspect-[9/16] rounded-[var(--radius-image)] overflow-hidden border border-border shadow-sm mt-6 sm:mt-10"
            >
              <Media
                src={rightImageSrc}
                alt={rightImageAlt}
                className="size-full object-cover"
              />
              <div className="absolute bottom-3 left-3 right-3 bg-background/90 backdrop-blur-sm p-2 rounded-lg border border-border text-center">
                <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary font-medium flex items-center justify-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-primary" /> Creator Studio
                </p>
              </div>
            </motion.div>

            {/* Decorative Sticker Badge */}
            <div className="absolute -top-6 -left-6 z-20 pointer-events-none hidden sm:block">
              <ToastedSticker text="100% Plant-First" glyph="heart" className="size-24" />
            </div>
          </div>

          {/* Large Text Area / Personal Introduction & Social Badges */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8 bg-tint-1 border border-border rounded-[var(--radius-card)] p-6 sm:p-10 relative">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-background border border-border font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">
                  <MapPin className="w-3.5 h-3.5 text-primary" /> {location}
                </span>
                <a
                  href={`https://instagram.com/${instagramHandle.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-background border border-border font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" /> {instagramHandle}
                </a>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-background border border-border font-mono text-[length:var(--text-label)] tracking-[var(--label-tracking)] text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" /> {email}
                </a>
              </div>

              {/* Personal Intro Paragraph */}
              <div className="space-y-4">
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-primary">
                  Crafting Delicious Stories for Health & Wellness Brands
                </h3>
                <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
                  {bioParagraph}
                </p>
              </div>

              {/* Creator Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-border/60">
                <div className="p-3 bg-background rounded-lg border border-border text-center">
                  <p className="font-[family-name:var(--font-heading)] text-2xl font-bold text-primary">150K+</p>
                  <p className="font-mono text-[length:var(--text-small)] uppercase text-muted-foreground">Followers</p>
                </div>
                <div className="p-3 bg-background rounded-lg border border-border text-center">
                  <p className="font-[family-name:var(--font-heading)] text-2xl font-bold text-primary">1.2M+</p>
                  <p className="font-mono text-[length:var(--text-small)] uppercase text-muted-foreground">Monthly Reach</p>
                </div>
                <div className="p-3 bg-background rounded-lg border border-border text-center col-span-2 sm:col-span-1">
                  <p className="font-[family-name:var(--font-heading)] text-2xl font-bold text-primary">78%</p>
                  <p className="font-mono text-[length:var(--text-small)] uppercase text-muted-foreground">Female Audience</p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-4 flex flex-wrap items-center gap-4 border-t border-border/60">
              <a href="#contact" className="btn-primary">
                <p className="btn-label">Book Brand Collaboration</p>
              </a>
              <a href={`mailto:${email}`} className="btn-secondary">
                <p className="btn-label">Direct Email Inquiry</p>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
