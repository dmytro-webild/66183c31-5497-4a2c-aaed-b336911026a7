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
    title: " Instagram Partnerships",
    subtitle: "High-Converting Viral Content",
    description: "Content created for KathyFit&Well and shared with my audience. I love bringing brands into my content through original recipes, creative product integrations, and everyday lifestyle moments that feel natural to my page.",
    deliverables: [
      "Product tagging and Instagram Collab posts",
      "Instagram Stories with links and product features",
      "Sponsored Instagram Reels and organic social posts",
      "Raw Footage & Hook Variations, when requested"
    ],
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796668300702-9njuur4x.jpg",
    imageAlt: "Young woman videoblogger cooking at the kitchen and filming",
    iconName: "video"
  },
  {
    id: "s2",
    title: "UGC Content Creation",
    subtitle: "Kitchen-Tested Culinary Magic",
    description: "Visually engaging content created specifically for brands to use across their own platforms. From product photography to short-form videos, I focus on creating natural, thoughtful content that showcases products in an approachable way.",
    deliverables: [
      "Product demonstrations and lifestyle videos",
      "Recipe videos and food content",
      "Product photography and creative stills",
      "Raw footage, alternate hooks, and additional edits"
    ],
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N4K8lzkvjdkxQFZAyYw1vI2Tn8/uploaded-1796668370521-sv4yj9nn.jpg?_wi=1",
    imageAlt: "Healthy oatmeal with fresh fruits for breakfast",
    iconName: "utensils"
  }
];

type ServicesOfferingsSectionProps = {
  label?: string;
  title?: string;
  services?: ServiceOffering[];
};

export default function ServicesOfferingsSection({
  label = "",
  title = "Ways We Can Work Together",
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
