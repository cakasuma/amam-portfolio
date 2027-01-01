import type { CSSProperties, ReactNode } from "react";
import { Card } from "@/components/ui/Card";
import { ParallaxBackdrop } from "@/app/components/ParallaxBackdrop";

/**
 * Shared plumbing for the `reveal` prop on the section primitives below.
 *
 * `reveal` opts an element into the scroll-driven reveal defined in
 * `globals.css`: it rises and fades in as it enters the viewport, rather than
 * animating once on load the way `animate` does. The two are mutually
 * exclusive — an element carrying both would run two animations against the
 * same `opacity` and `transform` — so every caller below lets `reveal` win.
 *
 * `revealStart` shifts how far into the element's entry the reveal runs — the
 * whole range moves, not just its start, so a raised value keeps a card a
 * constant beat behind its neighbour rather than racing it to the finish.
 * Staggering two side-by-side cards is the only reason to set it.
 */
function revealAttrs(reveal: boolean, revealStart?: number) {
  if (!reveal) return { className: "", style: undefined };

  return {
    className: "reveal-on-scroll",
    style:
      revealStart === undefined
        ? undefined
        : ({ "--reveal-start": `${revealStart}%` } as CSSProperties),
  };
}

interface PageLayoutProps {
  children: ReactNode;
  className?: string;
  maxWidth?: "4xl" | "5xl" | "6xl" | "7xl";
  gradient?: boolean;
}

export default function PageLayout({
  children,
  className = "",
  maxWidth = "6xl",
  gradient = true,
}: PageLayoutProps) {
  const gradientClass = gradient
    ? "bg-gradient-to-br from-background via-background-secondary to-background"
    : "bg-background";

  const widthClass = {
    "4xl": "max-w-4xl",
    "5xl": "max-w-5xl",
    "6xl": "max-w-6xl",
    "7xl": "max-w-7xl",
  }[maxWidth];

  return (
    /* `isolate` keeps the backdrop's stacking context local, so a plane at
       `z-0` can never rise into the fixed header's layer. */
    <div className={`relative isolate min-h-svh ${gradientClass} ${className}`}>
      <ParallaxBackdrop />
      <div
        className={`relative z-10 ${widthClass} mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16`}
      >
        {children}
      </div>
    </div>
  );
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  level?: 1 | 2 | 3;
  animate?: boolean;
}

export function PageHeader({
  title,
  subtitle,
  children,
  level = 1,
  animate = true,
}: PageHeaderProps) {
  const headingClass = {
    1: "text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-4 lg:mb-6",
    2: "text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 lg:mb-5",
    3: "text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2 lg:mb-4",
  }[level];

  const Heading = level === 1 ? "h1" : level === 2 ? "h2" : "h3";

  return (
    <header
      className={`text-center mb-12 lg:mb-16 ${animate ? "anim-fade-up" : ""}`}
    >
      {/* A short signal-coloured rule: the one repeated mark that ties every
          page heading to the home page's accent. */}
      <span
        aria-hidden="true"
        className="mx-auto mb-6 block h-1 w-12 rounded-full bg-gradient-to-r from-secondary to-primary"
      />
      <Heading className={headingClass}>{title}</Heading>
      {subtitle && (
        <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-6">
          {subtitle}
        </p>
      )}
      {children}
    </header>
  );
}

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "left" | "right";
  hover?: boolean;
  glass?: boolean;
  animate?: boolean;
  reveal?: boolean;
  revealStart?: number;
}

export function AnimatedCard({
  children,
  className = "",
  direction = "up",
  hover = true,
  glass = false,
  animate = true,
  reveal = false,
  revealStart,
}: AnimatedCardProps) {
  const loadAnimClass = animate
    ? direction === "left"
      ? "anim-fade-left"
      : direction === "right"
      ? "anim-fade-right"
      : "anim-fade-up"
    : "";

  const scrollReveal = revealAttrs(reveal, revealStart);
  const animClass = reveal ? scrollReveal.className : loadAnimClass;

  return (
    <Card
      className={`${animClass} ${className}`}
      style={scrollReveal.style}
      hover={hover}
      glass={glass}
    >
      {children}
    </Card>
  );
}

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  ariaLabel?: string;
  animate?: boolean;
  reveal?: boolean;
  revealStart?: number;
}

export function Section({
  children,
  className = "",
  id,
  ariaLabel,
  animate = true,
  reveal = false,
  revealStart,
}: SectionProps) {
  const scrollReveal = revealAttrs(reveal, revealStart);
  const animClass = reveal
    ? scrollReveal.className
    : animate
    ? "anim-fade-up"
    : "";

  return (
    <section
      id={id}
      className={`mb-8 lg:mb-12 ${animClass} ${className}`}
      style={scrollReveal.style}
      aria-label={ariaLabel}
    >
      {children}
    </section>
  );
}

interface HeroSectionProps {
  children: ReactNode;
  className?: string;
  /** `none` leaves the page backdrop visible through the hero. */
  background?: "gradient" | "solid" | "none";
  animate?: boolean;
  reveal?: boolean;
}

export function HeroSection({
  children,
  className = "",
  background = "gradient",
  animate = true,
  reveal = false,
}: HeroSectionProps) {
  return (
    <Section
      className={`text-center py-4 md:py-8 ${
        background === "gradient"
          ? "bg-gradient-to-br from-background to-background-secondary"
          : background === "solid"
          ? "bg-background"
          : ""
      } ${className}`}
      ariaLabel="Hero section"
      animate={animate}
      reveal={reveal}
    >
      {children}
    </Section>
  );
}

interface ContentGridProps {
  children: ReactNode;
  columns?: 1 | 2 | 3;
  gap?: "sm" | "md" | "lg";
  className?: string;
  /** Anchor target, so a grid can be the destination of an in-page link. */
  id?: string;
}

export function ContentGrid({
  children,
  columns = 2,
  gap = "lg",
  className = "",
  id,
}: ContentGridProps) {
  const gridCols = {
    1: "grid-cols-1",
    2: "grid-cols-1 lg:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  }[columns];

  const gridGap = { sm: "gap-4", md: "gap-6", lg: "gap-8" }[gap];

  return (
    <div id={id} className={`grid ${gridCols} ${gridGap} ${className}`}>
      {children}
    </div>
  );
}

interface CTASectionProps {
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
  variant?: "primary" | "secondary";
  animate?: boolean;
  reveal?: boolean;
  revealStart?: number;
}

export function CTASection({
  title,
  description,
  children,
  className = "",
  variant = "primary",
  animate = true,
  reveal = false,
  revealStart,
}: CTASectionProps) {
  // The primary variant is an ink panel lit from above by the two accents,
  // with a faint grid. It reads the same in both themes because every colour
  // is a token.
  const bgClass =
    variant === "primary"
      ? "relative overflow-hidden bg-card text-foreground"
      : "bg-accent text-foreground border border-border";

  return (
    <Section
      className={`text-center ${className}`}
      animate={animate}
      reveal={reveal}
      revealStart={revealStart}
    >
      <Card className={`${bgClass} p-8 md:p-14`} hover={false}>
        {variant === "primary" && (
          <>
            <div
              aria-hidden="true"
              className="grid-lines pointer-events-none absolute inset-0"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[36rem] max-w-[140%] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 35% 50%, color-mix(in srgb, var(--secondary) 45%, transparent), transparent 60%), radial-gradient(circle at 65% 50%, color-mix(in srgb, var(--primary) 45%, transparent), transparent 60%)",
              }}
            />
          </>
        )}
        <div className="relative">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            {title}
          </h2>
          {description && (
            <p className="text-lg md:text-xl mb-8 text-text-secondary max-w-2xl mx-auto">
              {description}
            </p>
          )}
          {children}
        </div>
      </Card>
    </Section>
  );
}
