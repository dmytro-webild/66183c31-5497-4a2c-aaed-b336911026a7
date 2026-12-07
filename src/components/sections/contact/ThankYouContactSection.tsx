import { motion } from "motion/react";
import Media from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";
import ToastedSticker from "@/components/kit/ToastedSticker";
import { Mail, Instagram, MapPin, Send, Heart, CheckCircle2 } from "lucide-react";

type ThankYouContactSectionProps = {
  label?: string;
  title?: string;
  thankYouParagraph?: string;
  imageSrc?: string;
  imageAlt?: string;
  email?: string;
  instagramHandle?: string;
  location?: string;
};

export default function ThankYouContactSection({
  label = "/Thank You & Contact",
  title = "Thank You for Exploring My Creative Space!",
  thankYouParagraph = "I truly appreciate you taking the time to explore my recipe portfolio and brand content work. Whether you're a food brand looking for custom recipe development, viral short-form video reels, editorial food styling, or a long-term ambassador partnership — I'd love to collaborate and create something delicious together!",
  imageSrc = "https://img.b2bpic.net/free-photo/portrait-smiling-brunette-woman-sits-home-drinks-cup-tea-kitchen-relaxes-enjoys-dayoff_1258-199873.jpg",
  imageAlt = "Portrait of smiling brunette woman sits at home drinks cup of tea in kitchen relaxes enjoys dayoff",
  email = "kathyfitandwell@gmail.com",
  instagramHandle = "@kathyfitandwell",
  location = "Los Angeles, CA"
}: ThankYouContactSectionProps) {
  const form = useSiteForm();

  return (
    <section id="contact" className="relative bg-tint-1 py-[var(--section-space)] text-foreground border-t border-border overflow-hidden">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Photo of Kathy (9:16 Vertical) + Thank You Copy */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative aspect-[9/16] w-full max-w-[380px] mx-auto lg:mx-0 rounded-[var(--radius-image)] overflow-hidden border border-border shadow-sm">
              <Media
                src={imageSrc}
                alt={imageAlt}
                className="size-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-background/90 backdrop-blur-sm p-3 rounded-lg border border-border text-center">
                <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] font-medium text-primary flex items-center justify-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-primary fill-primary/20" /> Let's Create Delicious Content
                </p>
              </div>

              {/* Decorative Sticker */}
              <div className="absolute -top-4 -right-4 z-20 pointer-events-none hidden sm:block">
                <ToastedSticker text="Open for Collabs" glyph="heart" className="size-20" />
              </div>
            </div>

            {/* Thank-You Paragraph */}
            <div className="bg-background border border-border rounded-[var(--radius-card)] p-6 space-y-4 shadow-sm">
              <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-primary">
                Let's Work Together
              </h3>
              <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                {thankYouParagraph}
              </p>

              {/* Contact Information List */}
              <div className="pt-4 border-t border-border/60 space-y-2.5 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">
                <div className="flex items-center gap-2 text-foreground">
                  <Mail className="w-4 h-4 text-primary shrink-0" />
                  <a href={`mailto:${email}`} className="hover:underline font-medium">
                    {email}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <Instagram className="w-4 h-4 text-primary shrink-0" />
                  <a href={`https://instagram.com/${instagramHandle.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="hover:underline font-medium">
                    {instagramHandle}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  <span>{location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Brand Inquiry Form */}
          <div className="lg:col-span-7 bg-background border border-border rounded-[var(--radius-card)] p-6 sm:p-10 shadow-sm space-y-6">
            <div>
              <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground bg-tint-1 px-3 py-1 rounded-full border border-border">
                Brand Inquiry Form
              </span>
              <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-primary mt-3">
                Send a Project or Partnership Inquiry
              </h3>
              <p className="text-[length:var(--text-body)] text-muted-foreground mt-1">
                Fill out the details below to receive my media kit, rate card, and availability.
              </p>
            </div>

            {form.sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 bg-tint-1 border border-border rounded-lg text-center space-y-3"
              >
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-bold text-primary">
                  Inquiry Sent Successfully!
                </h4>
                <p className="text-[length:var(--text-body)] text-muted-foreground max-w-md mx-auto">
                  Thank you! Kathy will review your project deliverables and reply within 24-48 business hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={form.onSubmit} className="space-y-6">
                {form.honeypot}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2">
                      Your Name / Contact Person *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full border-b border-input bg-transparent py-2.5 text-[length:var(--text-body)] text-foreground outline-none placeholder:text-muted-foreground focus:border-foreground"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="e.g. kathyfitandwell@gmail.com"
                      className="w-full border-b border-input bg-transparent py-2.5 text-[length:var(--text-body)] text-foreground outline-none placeholder:text-muted-foreground focus:border-foreground"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2">
                      Brand / Company Name
                    </label>
                    <input
                      type="text"
                      name="company"
                      placeholder="e.g. Oatly Foods"
                      className="w-full border-b border-input bg-transparent py-2.5 text-[length:var(--text-body)] text-foreground outline-none placeholder:text-muted-foreground focus:border-foreground"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2">
                      Service Interest
                    </label>
                    <select
                      name="service"
                      className="w-full border-b border-input bg-transparent py-2.5 text-[length:var(--text-body)] text-foreground outline-none focus:border-foreground"
                    >
                      <option value="short-form-video">Short-Form Video Reels / TikTok</option>
                      <option value="recipe-development">Recipe Development & Styling</option>
                      <option value="food-photography">Editorial Food Photography</option>
                      <option value="brand-ambassador">Full Brand Ambassador Campaign</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2">
                    Project Details & Target Launch Date
                  </label>
                  <textarea
                    name="details"
                    rows={4}
                    placeholder="Tell me about your product, campaign goals, key deliverables, and preferred timing..."
                    className="w-full border-b border-input bg-transparent py-2.5 text-[length:var(--text-body)] text-foreground outline-none placeholder:text-muted-foreground focus:border-foreground resize-none"
                  />
                </div>

                {form.failed && (
                  <p className="font-mono text-[length:var(--text-small)] text-destructive">
                    {form.error || "Form submission failed. Please check details and try again."}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={form.sending}
                  className="btn-primary w-full"
                >
                  <p className="btn-label inline-flex items-center gap-2">
                    {form.sending ? "Sending Inquiry..." : "Submit Brand Inquiry"}
                    <Send className="w-4 h-4" />
                  </p>
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
