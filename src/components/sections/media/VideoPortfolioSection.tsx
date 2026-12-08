type VideoPortfolioSectionProps = {
  paragraph?: string;
};

export default function VideoPortfolioSection({
  paragraph = `I believe the best content comes from creating something people genuinely enjoy watching, connect with, and find value in.

When working with a brand, I love taking the time to get to know what makes it special. Understanding its goals and the people it wants to reach helps me come up with ideas that feel like a natural fit. My goal is always to create something that feels true to the brand, connects with its audience, and is something we’re both genuinely excited to share.`
}: VideoPortfolioSectionProps) {
  return (
    <section id="media" className="relative bg-tint-1 py-[var(--section-space)] text-foreground border-y border-border">
      <div className="w-[var(--container)] mx-auto">
        <div className="max-w-4xl mx-auto bg-background border border-border rounded-[var(--radius-card)] p-8 sm:p-12 shadow-sm">
          <p className="text-[length:var(--text-body-lg)] text-foreground leading-relaxed whitespace-pre-line">
            {paragraph}
          </p>
        </div>
      </div>
    </section>
  );
}
