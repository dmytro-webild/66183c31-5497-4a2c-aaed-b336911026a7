type VideoPortfolioSectionProps = {
  paragraph?: string;
};

export default function VideoPortfolioSection({
  paragraph = "Write your paragraph here."
}: VideoPortfolioSectionProps) {
  return (
    <section id="media" className="relative bg-tint-1 py-[var(--section-space)] text-foreground border-y border-border">
      <div className="w-[var(--container)] mx-auto">
        <div className="max-w-4xl mx-auto bg-background border border-border rounded-[var(--radius-card)] p-8 sm:p-12 shadow-sm">
          <p className="text-[length:var(--text-body-lg)] text-foreground leading-relaxed">
            {paragraph}
          </p>
        </div>
      </div>
    </section>
  );
}
