import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import ToastedSticker from "@/components/kit/ToastedSticker";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterLink = { label: string; href?: string };
type FooterColumn = { title: string; items: FooterLink[] };

type FooterWordmarkMarqueeProps = {
  wordmark?: string;
  stickerText?: string;
  columns?: FooterColumn[];
  copyright?: string;
  credit?: string;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_COLUMNS: FooterColumn[] = [
  { title: "Location", items: [{ label: "Los Angeles, CA" }] },
  { title: "Direct Contact", items: [{ label: "kathyfitandwell@gmail.com", href: "mailto:kathyfitandwell@gmail.com" }, { label: "@kathyfitandwell", href: "https://instagram.com/kathyfitandwell" }] },
  { title: "Socials", items: [{ label: "Instagram", href: "https://instagram.com/kathyfitandwell" }, { label: "TikTok", href: "https://tiktok.com" }, { label: "Pinterest", href: "https://pinterest.com" }, { label: "YouTube", href: "https://youtube.com" }] },
  { title: "Navigation", items: [{ label: "Home", href: "/" }, { label: "About Me", href: "/#about" }, { label: "Recipe Portfolio", href: "/#recipes" }, { label: "Brand Content & Media", href: "/#media" }, { label: "Services", href: "/#services" }, { label: "Brands I've Worked With", href: "/#brands" }, { label: "Audience & Reach", href: "/#audience" }, { label: "Thank You / Contact", href: "/#contact" }] },
];

const FooterWordmarkMarquee = ({
  wordmark = "KathyFit&Well",
  stickerText = "food content creator",
  columns = DEFAULT_COLUMNS,
  copyright = "© 2026 KathyFit&Well. All rights reserved.",
  credit = "Designed for KathyFit&Well",
  ariaLabel = "Footer",
  className,
}: FooterWordmarkMarqueeProps) => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);

  return (
    <footer ref={ref} aria-label={ariaLabel} className={cn("relative overflow-x-clip bg-background pb-8 pt-[var(--section-space)] text-foreground", className)}>
      <p className="sr-only">{wordmark}</p>
      <div aria-hidden="true" className="overflow-hidden">
        <motion.div style={{ x: reduce ? 0 : x }} className="flex w-max items-center">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center">
              <p className="whitespace-nowrap px-[clamp(1rem,2vw,2rem)] text-[length:var(--text-display)] leading-[1.1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] text-primary">
                {wordmark}
              </p>
              <ToastedSticker text={stickerText} glyph="star" delay={i * 0.05} className="size-[clamp(5rem,10vw,9.5rem)] shrink-0" />
            </div>
          ))}
        </motion.div>
      </div>
      <div className="mx-auto mt-[clamp(3rem,6vw,5.5rem)] w-[var(--container)]">
        <div className="grid grid-cols-2 gap-x-[var(--gap)] gap-y-[clamp(2.5rem,4vw,3.5rem)] sm:grid-cols-4">
          {columns.map((column, index) => (
            <div key={index} className="flex min-w-0 flex-col gap-5">
              <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-primary">{column.title}</h3>
              <ul className="flex flex-col gap-2.5">
                {column.items.map((item, i) => (
                  <li key={i}>
                    {item.href ? (
                      <a href={item.href} className="group inline-flex items-center gap-1 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] [overflow-wrap:anywhere] hover:opacity-70">
                        <p className="min-w-0">{item.label}</p>
                        <ArrowUpRight aria-hidden="true" className="size-[1em] shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    ) : (
                      <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] [overflow-wrap:anywhere]">{item.label}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-[clamp(3rem,6vw,5rem)] flex w-[var(--container)] flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
        <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] opacity-70">{copyright}</p>
        <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] opacity-70">{credit}</p>
      </div>
    </footer>
  );
};

export default FooterWordmarkMarquee;
