import Media from "@/components/kit/Media";
import { Video, Utensils, Camera, Award, ArrowUpRight, CheckCircle2 } from "lucide-react";

export type ServiceOffering = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  imageSrc: string;
  imageAlt: string;
  iconName: "video" | "utensils" | "camera" | "award";
};

const DEFAULT_SERVICES: ServiceOffering[] = [
  {
    id: "s1",
    title: "Short-Form Video Reels & TikTok UGC",
    subtitle: "High-Converting Viral Content",
    description: "Dynamic 9:16 short-form video content showcasing your brand's ingredients or products with trending audio, voiceovers, crisp ASMR cuts, and aesthetic plating.",
    deliverables: [
      "15-60s Optimized 9:16 Video Reels",
      "Organic Social Post + Tagging",
      "Full Digital Rights for Ad Licensing",
      "Raw Footage & Hook Variations"
    ],
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796668300702-9njuur4x.jpg",
    imageAlt: "Young woman videoblogger cooking at the kitchen and filming",
    iconName: "video"
  },
  {
    id: "s2",
    title: "Custom Recipe Development & Styling",
    subtitle: "Kitchen-Tested Culinary Magic",
    description: "Original plant-forward, gluten-free, or healthy gourmet recipes tailored specifically to highlight your brand's product benefits and unique flavor profile.",
    deliverables: [
      "Original Kitchen-Tested Written Recipe",
      "High-Res Step-by-Step Food Imagery",
      "Ingredient & Serving Guide",
      "Perpetual Commercial Usage Rights"
    ],
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796668370521-sv4yj9nn.jpg?_wi=1",
    imageAlt: "Healthy oatmeal with fresh fruits for breakfast",
    iconName: "utensils"
  },
  {
    id: "s3",
    title: "Editorial Food & Product Photography",
    subtitle: "Aesthetic High-Res Imagery",
    description: "Studio-quality vertical 9:16 food photography highlighting textures, vibrant colors, and organic lifestyle scenes perfect for social media feeds and website banners.",
    deliverables: [
      "High-Resolution Edited Stills (9:16 & 4:5)",
      "Prop & Floral Food Styling",
      "Color Grading & Retouching",
      "Social & Digital Ad Rights"
    ],
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796668370521-sv4yj9nn.jpg?_wi=2",
    imageAlt: "Avocado toast on plate with tomatoes and sauce",
    iconName: "camera"
  },
  {
    id: "s4",
    title: "Brand Ambassador & Campaign Partnerships",
    subtitle: "Long-Term Creative Synergy",
    description: "Dedicated monthly brand ambassadorships including recurring recipe series, Instagram story takeovers, live cooking demos, and cross-platform campaign reach.",
    deliverables: [
      "Multi-Month Content Series",
      "Dedicated Instagram Story Takeovers",
      "Monthly Performance & Reach Analytics",
      "Priority Recipe Integration"
    ],
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796668392177-dx5m0ir4.jpg",
    imageAlt: "Closeup shot of healthy smoothie bowls with fruits and granola",
    iconName: "award"
  }
];

type ServicesOfferingsSectionProps = {
  label?: string;
  title?: string;
  services?: ServiceOffering[];
};

export default function ServicesOfferingsSection({
  label = "/Creator Services & Offerings",
  title = "Tailored Content Packages & Creative Collaborations",
  services = DEFAULT_SERVICES
}: ServicesOfferingsSectionProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "video":
        return <Video className="w-5 h-5 text-primary" />;
      case "utensils":
        return <Utensils className="w-5 h-5 text-primary" />;
      case "camera":
        return <Camera className="w-5 h-5 text-primary" />;
      case "award":
        return <Award className="w-5 h-5 text-primary" />;
      default:
        return <Video className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <section id="services" className="relative bg-background py-[var(--section-space)] text-foreground">
      <div className="w-[var(--container)] mx-auto">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-3">
            {label}
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-primary">
            {title}
          </h2>
        </div>

        {/* Services Stacked Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((item) => (
            <div
              key={item.id}
              className="bg-tint-1 border border-border rounded-[var(--radius-card)] p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
            >
              <div className="space-y-6">
                
                {/* Top Badge & Icon */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center">
                    {getIcon(item.iconName)}
                  </div>
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground bg-background px-3 py-1 rounded-full border border-border">
                    {item.subtitle}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  
                  {/* Left Column 9:16 Vertical Thumbnail */}
                  <div className="sm:col-span-5 relative aspect-[9/16] w-full rounded-[var(--radius-image)] overflow-hidden border border-border">
                    <Media
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      className="size-full object-cover"
                    />
                  </div>

                  {/* Right Column Title & Description */}
                  <div className="sm:col-span-7 space-y-4">
                    <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-primary">
                      {item.title}
                    </h3>
                    <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>

                    {/* Deliverables Checklist */}
                    <ul className="space-y-2 pt-2 border-t border-border/60">
                      {item.deliverables.map((deliv, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-[length:var(--text-small)] font-mono text-foreground">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                          <span>{deliv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>

              {/* Bottom CTA */}
              <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  Custom Rates & Media Kit Available
                </span>
                <a
                  href="#contact"
                  className="btn-primary"
                >
                  <p className="btn-label inline-flex items-center gap-1">
                    Inquire Offering
                    <ArrowUpRight className="w-4 h-4 ml-1" />
                  </p>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
