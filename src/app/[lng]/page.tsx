import type { Metadata } from "next";
import { localizedPageMetadata } from "@/lib/page-metadata";
import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FaLinkedin,
  FaGithub,
  FaTwitter,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FiArrowDown,
  FiArrowUpRight,
  FiZap,
  FiTarget,
  FiMessageSquare,
} from "@/components/icons";
import PageLayout, {
  AnimatedCard,
  Section,
  HeroSection,
  ContentGrid,
  CTASection,
} from "@/app/components/PageLayout";
import { Button, Card } from "@/components/ui";
import { usingTranslation } from "@/app/i18n";

interface HomeProps {
  params: Promise<{
    lng: string;
  }>;
}

export async function generateMetadata({ params }: HomeProps): Promise<Metadata> {
  const { lng } = await params;
  return localizedPageMetadata(lng, "");
}

export default async function Home({ params }: HomeProps) {
  const { lng } = await params;
  const { t } = await usingTranslation(lng);

  const contactInfo = [
    {
      icon: <FaEnvelope className="text-signal" aria-hidden="true" />,
      text: t("email") || "amammustofa@gmail.com",
      label: t("contact-info.email-label") || "Email",
      href: "mailto:amammustofa@gmail.com",
    },
    {
      // The link has always gone to wa.me, so a generic phone glyph was
      // mis-signalling where it lands. `--success` rather than WhatsApp's own
      // green: `theming` wants colour to come from the token set, and at this
      // size it reads the same.
      icon: <FaWhatsapp className="text-success" aria-hidden="true" />,
      text: t("phone") || "+60 10-844 4970",
      label: t("contact-info.phone-label") || "Phone",
      href: "https://wa.me/60108444970",
    },
    {
      icon: <FaMapMarkerAlt className="text-signal" aria-hidden="true" />,
      text: t("location") || "Kuala Lumpur, Malaysia",
      label: t("contact-info.location-label") || "Location",
      href: "https://maps.google.com/?q=Kuala+Lumpur,+Malaysia",
    },
  ];

  const socialLinks = [
    {
      href: "https://www.linkedin.com/in/mustofa-ghaleb-amami?originalSubdomain=my",
      icon: FaLinkedin,
      label: "LinkedIn",
    },
    {
      href: "https://github.com/cakasuma",
      icon: FaGithub,
      label: "GitHub",
    },
    {
      href: "https://x.com/cakasuma",
      icon: FaTwitter,
      label: "X",
    },
  ];

  const skills = [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Tailwind CSS",
    "PostgreSQL",
  ];

  // Onward paths for a visitor who is interested but not ready to make contact.
  // The closing CTA is the only exit otherwise, and by then the nav is far
  // above them.
  const exploreLinks = [
    {
      href: `/${lng}/resume`,
      title: t("explore.resume-title") || "Résumé",
      description:
        t("explore.resume-description") ||
        "The roles, the stack, and what I actually shipped in each.",
    },
    {
      href: `/${lng}/portfolio`,
      title: t("explore.portfolio-title") || "Portfolio",
      description:
        t("explore.portfolio-description") ||
        "Projects I have built, with the problem each one set out to solve.",
    },
    {
      href: `/${lng}/blog`,
      title: t("explore.blog-title") || "Blog",
      description:
        t("explore.blog-description") ||
        "Notes on engineering, leading a team, and teaching.",
    },
  ];

  return (
    <PageLayout>
      <HeroSection animate={false} background="none">
        {/*
          The hero is sized to the usable viewport — the space below the sticky
          header and above the mobile dock — with the identity in it and the
          scroll cue at its foot, so the fold lands on a section boundary. The
          `14rem` / `15rem` allowances are the real chrome: header + dock + page
          padding on small screens, header + padding on large.

          It carries only the identity: portrait, name and role. What makes it
          feel alive is decoration layered on top, all of it CSS:
          - a spotlight that follows a fine pointer (`data-glow`, fed by
            `PointerGlow`), resting top-centre on touch screens;
          - a slow accent sweep across the name, a blinking caret after the
            role, and a rotating ring and orbit around the portrait;
          - the existing `hero-plane` scroll parallax.
          Every one of them is suppressed for `prefers-reduced-motion: reduce`
          and is `aria-hidden`; see `globals.css`.
        */}
        <div
          data-glow=""
          className="relative flex flex-col min-h-[calc(100svh-14rem)] lg:min-h-[calc(100svh-15rem)]"
        >
          <div aria-hidden="true" className="hero-spotlight" />

          <div className="relative flex flex-1 flex-col-reverse items-center justify-center gap-8 lg:grid lg:grid-cols-[1.25fr_1fr] lg:gap-12">
            <div
              className="hero-plane text-center lg:text-left"
              style={{ "--parallax-y": "22px" } as CSSProperties}
            >
              <h1 className="hero-name text-[2.75rem] leading-[0.95] sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tighter mb-5">
                {t("name") || "Mustofa Amami"}
              </h1>

              <p className="font-mono text-base sm:text-lg lg:text-xl text-text-secondary max-w-xl mx-auto lg:mx-0">
                <span aria-hidden="true" className="text-signal mr-2">
                  &gt;_
                </span>
                {t("role") || "Full-Stack Developer & UI/UX Enthusiast"}
                <span aria-hidden="true" className="caret" />
              </p>
            </div>

            <div
              className="hero-plane relative w-40 h-40 sm:w-52 sm:h-52 lg:w-72 lg:h-72 mx-auto"
              style={
                {
                  "--parallax-y": "40px",
                  "--parallax-scale": "0.97",
                } as CSSProperties
              }
            >
              {/* Furthest plane: a bloom behind the portrait. */}
              <div
                aria-hidden="true"
                className="hero-plane pointer-events-none absolute -inset-12 rounded-full"
                style={
                  {
                    "--parallax-y": "32px",
                    "--parallax-scale": "1.12",
                    "--parallax-opacity": "0.4",
                    backgroundImage:
                      "radial-gradient(circle, color-mix(in srgb, var(--primary) 30%, transparent) 0%, transparent 68%)",
                  } as CSSProperties
                }
              />
              <div aria-hidden="true" className="portrait-orbit" />
              <div aria-hidden="true" className="portrait-ring" />
              <div className="relative w-full h-full">
                <Image
                  src="/image-amam.png"
                  alt="Mustofa Amami - Full-Stack Developer Portrait"
                  width={288}
                  height={288}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 640px) 160px, (max-width: 1024px) 208px, 288px"
                  className="rounded-full object-cover w-full h-full ring-4 ring-background shadow-2xl"
                  style={{ objectPosition: "center 15%" }}
                />
                <span
                  className="absolute bottom-3 right-4 lg:bottom-6 lg:right-8 flex h-6 w-6 items-center justify-center rounded-full bg-background shadow-lg"
                  title="Available for projects"
                >
                  <span className="status-dot" />
                </span>
              </div>
            </div>
          </div>

          {/*
            A real anchor, not a decorative flourish: operable, present in the
            accessibility tree, and working under reduced motion and without
            scroll-timeline support. The bob is decoration on top of it.
          */}
          <a
            href="#intro"
            className="relative group mx-auto mt-8 inline-flex min-h-11 items-center gap-3 rounded-full border border-border bg-card/60 px-5 py-2.5 text-text-secondary backdrop-blur transition-colors duration-200 hover:text-foreground hover:border-secondary"
          >
            <span className="text-sm font-medium tracking-wide">
              {t("scroll-cue") || "Scroll to read on"}
            </span>
            <span aria-hidden="true" className="scroll-cue-arrow leading-none">
              <FiArrowDown className="h-4 w-4" />
            </span>
          </a>
        </div>
      </HeroSection>

      {/* What the hero used to carry: the payoff for scrolling. The block lags
          as it crosses the viewport while its three parts rise in sequence. The
          lag is on the wrapper and the rises are on the children, because two
          animations on one element would both drive `transform`. */}
      <Section
        className="mb-16 lg:mb-24"
        id="intro"
        ariaLabel="Introduction"
        animate={false}
      >
        <div
          className="parallax-drift"
          style={{ "--parallax-y": "26px" } as CSSProperties}
        >
          <p className="reveal-on-scroll text-lg lg:text-2xl text-text-secondary mb-10 max-w-3xl mx-auto text-center leading-relaxed lg:leading-relaxed">
            {t("hero-description") ||
              "Passionate about creating beautiful, functional web experiences with modern technologies."}
          </p>

          <div
            className="reveal-on-scroll flex flex-wrap justify-center gap-3 mb-8"
            style={{ "--reveal-start": "20%" } as CSSProperties}
          >
            {contactInfo.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.label === "Location" ? "_blank" : undefined}
                rel={
                  item.label === "Location" ? "noopener noreferrer" : undefined
                }
                data-glow=""
                className="glow-card group flex min-h-11 items-center gap-3 rounded-full border border-border bg-card px-5 py-2.5 transition-[border-color,translate] duration-200 hover:-translate-y-0.5 active:scale-95"
              >
                <span className="flex items-center justify-center text-lg leading-none">
                  {item.icon}
                </span>
                <span className="text-sm font-medium text-text-secondary group-hover:text-foreground transition-colors duration-200">
                  {item.text}
                </span>
              </a>
            ))}
          </div>

          <div
            className="reveal-on-scroll flex justify-center gap-3"
            style={{ "--reveal-start": "32%" } as CSSProperties}
          >
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                data-glow=""
                className="glow-card group flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-card text-foreground transition-[border-color,translate] duration-200 hover:-translate-y-1 active:scale-95"
                aria-label={`Visit my ${social.label} profile`}
              >
                <social.icon className="text-xl transition-transform duration-200 group-hover:scale-110" />
              </a>
            ))}
          </div>
        </div>
      </Section>

      <ContentGrid columns={2} className="mb-16 lg:mb-24" id="about">
        <AnimatedCard direction="left" reveal className="p-8">
          <header className="mb-5">
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground"
              >
                <FiZap className="h-5 w-5" />
              </span>
              {t("about.title") || "About Me"}
            </h2>
          </header>
          <p className="text-text-secondary leading-relaxed mb-4">
            {t("about.content") ||
              "I'm a passionate full-stack developer with expertise in modern web technologies."}
          </p>
          <p className="text-text-muted text-sm leading-relaxed">
            {t("about.learning") ||
              "Continuously learning and staying up-to-date with the latest industry trends and best practices."}
          </p>
        </AnimatedCard>

        {/* Staggered a little behind its neighbour so the pair reads as two
            beats rather than one. */}
        <AnimatedCard direction="right" reveal revealStart={25} className="p-8">
          <header className="mb-5">
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground"
              >
                <FiTarget className="h-5 w-5" />
              </span>
              {t("what-i-do.title") || "What I Do"}
            </h2>
          </header>
          <p className="text-text-secondary leading-relaxed mb-6">
            {t("what-i-do.content") ||
              "I specialize in building full-stack web applications using cutting-edge technologies."}
          </p>
          {/* The first track is the real list; the second is a hidden copy
              that makes the loop seamless, and only exists while motion is
              allowed. Hover or focus pauses it. */}
          <div className="marquee -mx-2">
            <ul className="marquee-track" aria-label="Skills">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="whitespace-nowrap rounded-full border border-border bg-accent px-3 py-1.5 font-mono text-xs text-foreground"
                >
                  {skill}
                </li>
              ))}
            </ul>
            <ul className="marquee-track marquee-copy" aria-hidden="true">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="whitespace-nowrap rounded-full border border-border bg-accent px-3 py-1.5 font-mono text-xs text-foreground"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </AnimatedCard>
      </ContentGrid>

      <Section
        className="mb-16 lg:mb-24"
        id="testimonials"
        ariaLabel="Client testimonials"
        reveal
      >
        <header className="text-center mb-10">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 flex items-center justify-center gap-3">
            <FiMessageSquare aria-hidden="true" className="h-7 w-7 text-signal" />
            {t("testimonials.title") || "What Clients Say"}
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            {t("testimonials.trusted") ||
              "Trusted by clients and colleagues for delivering high-quality work and exceptional results."}
          </p>
        </header>

        <ContentGrid columns={2} gap="md">
          {[
            {
              quote: t("testimonials.quote1"),
              author: t("testimonials.author1"),
            },
            {
              quote: t("testimonials.quote2"),
              author: t("testimonials.author2"),
            },
          ].map((item) => (
            <Card key={item.author} className="relative p-8">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-6 top-2 font-serif text-8xl leading-none text-secondary/25"
              >
                &rdquo;
              </span>
              <blockquote className="relative">
                <p className="text-text-secondary leading-relaxed mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-px w-8 bg-secondary"
                  />
                  <cite className="not-italic text-sm font-semibold text-foreground">
                    {item.author}
                  </cite>
                </footer>
              </blockquote>
            </Card>
          ))}
        </ContentGrid>
      </Section>

      <Section className="mb-16 lg:mb-24" ariaLabel="Keep exploring" reveal>
        <header className="text-center mb-10">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-3">
            {t("explore.title") || "Keep exploring"}
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            {t("explore.description") ||
              "Not ready to get in touch yet? There is more to look through."}
          </p>
        </header>

        <ContentGrid columns={3} gap="md">
          {exploreLinks.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={true}
              data-glow=""
              className="glow-card group flex flex-col gap-3 rounded-2xl border border-border bg-card p-7 transition-[border-color,translate] duration-200 hover:-translate-y-1 active:scale-[0.99]"
            >
              <span
                aria-hidden="true"
                className="font-mono text-sm text-text-muted"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="flex items-center justify-between gap-2 text-xl font-semibold text-foreground">
                {item.title}
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-signal transition-colors duration-200 group-hover:bg-secondary group-hover:text-secondary-foreground group-hover:border-secondary"
                >
                  <FiArrowUpRight className="nudge h-4 w-4" />
                </span>
              </span>
              <span className="text-sm text-text-muted leading-relaxed">
                {item.description}
              </span>
            </Link>
          ))}
        </ContentGrid>
      </Section>

      <CTASection
        title={t("cta.title") || "Ready to work together?"}
        description={
          t("cta.description") ||
          "Let's create something amazing together!"
        }
        variant="primary"
        reveal
      >
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href={`/${lng}/contact`} prefetch={true} className="group">
            <Button variant="cta" size="lg" className="cursor-pointer" tabIndex={-1}>
              {t("cta.get-in-touch") || "Get in Touch"}
              <FiArrowUpRight aria-hidden="true" className="nudge h-5 w-5" />
            </Button>
          </Link>
          <Link href={`/${lng}/portfolio`} prefetch={true}>
            <Button variant="outline" size="lg" className="cursor-pointer" tabIndex={-1}>
              {t("cta.view-my-work") || "View My Work"}
            </Button>
          </Link>
        </div>
      </CTASection>
    </PageLayout>
  );
}
