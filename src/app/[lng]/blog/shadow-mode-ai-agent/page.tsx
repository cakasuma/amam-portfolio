import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import type { TFunction } from "i18next";
import PageLayout, { PageHeader, Section } from "@/app/components/PageLayout";
import { Card, CardContent } from "@/components/ui";
import {
  FaArrowLeft,
  FaCalendarAlt,
  FaClock,
  FaTag,
} from "@/components/icons";
import { usingTranslation } from "@/app/i18n";

const SLUG = "shadow-mode-ai-agent";
const NS = "shadow-mode";
const PUBLISHED = "2026-12-29";
const TAGS = ["ai-agents", "whatsapp", "claude", "cloudflare-workers", "safety"];
// The agent's real commands and output, quoted as-is in both locales.
const SHADOW_LINE = "[shadow #1] I would reply: ...";
const FACT_LINE = "/fact Don't say where I am unless I said it myself.";
// Which of the three modes in `flow.modes` exist today, in the same order.
const MODE_BUILT = [true, true, false];

interface ShadowModePostProps {
  params: Promise<{ lng: string }>;
}

/** Read an array or object from the namespace (copy is structured JSON). */
function list<T = string>(t: TFunction, key: string): T[] {
  const value = t(key, { returnObjects: true }) as unknown;
  return Array.isArray(value) ? (value as T[]) : [];
}

export async function generateMetadata({
  params,
}: ShadowModePostProps): Promise<Metadata> {
  const { lng } = await params;
  const { t } = await usingTranslation(lng, NS);
  const path = `/${lng}/blog/${SLUG}`;
  const title = t("meta.title");
  const description = t("meta.description");

  return {
    title,
    description,
    keywords: list(t, "meta.keywords"),
    authors: [{ name: "Mustofa Amami", url: "https://www.amammustofa.com" }],
    openGraph: {
      type: "article",
      title,
      description,
      url: path,
      publishedTime: `${PUBLISHED}T00:00:00Z`,
      authors: ["Mustofa Amami"],
      tags: TAGS,
      locale: lng === "id" ? "id_ID" : "en_US",
      siteName: "Mustofa Amami Portfolio",
      images: [{ url: "/image-amam.png", alt: "Mustofa Amami" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/image-amam.png"],
    },
    alternates: {
      canonical: path,
      languages: {
        "en-US": `/en/blog/${SLUG}`,
        "id-ID": `/id/blog/${SLUG}`,
      },
    },
  };
}

/* ---------- small building blocks ---------- */

/**
 * Renders the light markup used in the copy files: **bold**, *italic* and
 * `code`. Anything else is plain text, so copy can never inject HTML.
 */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className="text-foreground">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code key={i} className="font-mono text-foreground">
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
          return <em key={i}>{part.slice(1, -1)}</em>;
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <>
      {items.map((text) => (
        <p key={text} className="mt-4 first:mt-0">
          <Rich text={text} />
        </p>
      ))}
    </>
  );
}

function H2({ children }: { children: ReactNode }) {
  return <h2 className="text-2xl font-bold text-foreground mb-4 mt-2">{children}</h2>;
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-3 list-disc pl-6">
      {items.map((text) => (
        <li key={text}>
          <Rich text={text} />
        </li>
      ))}
    </ul>
  );
}

/** A chat bubble, used for the made-up example messages. */
function Bubble({
  from,
  children,
  mine = false,
}: {
  from: string;
  children: ReactNode;
  mine?: boolean;
}) {
  return (
    <div className={`flex ${mine ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm border ${
          mine
            ? "bg-secondary/10 border-secondary/40 rounded-br-sm"
            : "bg-card border-border rounded-bl-sm"
        }`}
      >
        <p className="text-xs font-semibold text-text-muted mb-1">{from}</p>
        <p className="text-foreground">{children}</p>
      </div>
    </div>
  );
}

function ChatBox({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure className="my-6 rounded-xl border border-border bg-accent/10 p-4">
      <figcaption className="text-xs font-mono text-text-muted mb-3">{label}</figcaption>
      <div className="space-y-3">{children}</div>
    </figure>
  );
}

function CodeLine({ children }: { children: ReactNode }) {
  return (
    <pre className="my-6 overflow-x-auto rounded-xl border border-border bg-accent/10 p-4 font-mono text-sm text-foreground">
      <code>{children}</code>
    </pre>
  );
}

/* ---------- the message-flow diagram ---------- */

function FlowDiagram({ t }: { t: TFunction }) {
  const steps = list<{ title: string; detail: string }>(t, "flow.steps");
  const modes = list<{ name: string; detail: string; status: string }>(t, "flow.modes");

  return (
    <figure className="my-8" aria-labelledby="flow-caption">
      <ol>
        {steps.map((step, i) => (
          <li key={step.title} className="flex flex-col items-center">
            <div className="w-full rounded-xl border border-border bg-card p-4">
              <p className="font-semibold text-foreground">
                <span className="font-mono text-secondary mr-2">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {step.title}
              </p>
              <p className="text-sm mt-1">{step.detail}</p>
            </div>
            <span aria-hidden="true" className="text-secondary text-xl leading-8">
              ↓
            </span>
          </li>
        ))}
        <li className="flex flex-col items-center">
          <div className="w-full rounded-xl border-2 border-secondary/40 bg-secondary/10 p-4">
            <p className="font-semibold text-foreground">
              <span className="font-mono text-secondary mr-2">
                {String(steps.length + 1).padStart(2, "0")}
              </span>
              {t("flow.mode-step.title")}
            </p>
            <p className="text-sm mt-1">{t("flow.mode-step.detail")}</p>
            <div className="grid sm:grid-cols-3 gap-3 mt-4">
              {modes.map((mode, i) => {
                const built = MODE_BUILT[i] ?? false;
                return (
                  <div
                    key={mode.name}
                    className={`rounded-lg border p-3 bg-card ${
                      built ? "border-border" : "border-dashed border-border opacity-80"
                    }`}
                  >
                    <p className="font-semibold text-foreground">{mode.name}</p>
                    <p className="text-xs mt-1">{mode.detail}</p>
                    <p
                      className={`text-xs font-medium mt-2 ${
                        built ? "text-success" : "text-text-muted"
                      }`}
                    >
                      {mode.status}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </li>
      </ol>
      <figcaption id="flow-caption" className="text-xs text-text-muted text-center mt-3">
        {t("flow.caption")}
      </figcaption>
    </figure>
  );
}

/* ---------- the page ---------- */

export default async function ShadowModePost({ params }: ShadowModePostProps) {
  const { lng } = await params;
  const [{ t }, { t: tBlog }] = await Promise.all([
    usingTranslation(lng, NS),
    usingTranslation(lng, "blog"),
  ]);

  const backLink = (
    <Link
      href={`/${lng}/blog`}
      className="inline-flex items-center gap-2 text-text-secondary hover:text-secondary transition-colors"
    >
      <FaArrowLeft className="w-4 h-4" />
      {tBlog("back-to-blog")}
    </Link>
  );

  return (
    <PageLayout maxWidth="4xl">
      <Section id="back-link" ariaLabel="Navigation" animate={false} className="mb-4">
        {backLink}
      </Section>

      <PageHeader title={t("meta.title")} subtitle={t("meta.description")} level={1}>
        <div className="flex flex-wrap items-center justify-center gap-4 text-text-muted text-sm">
          <span className="flex items-center gap-1">
            <FaCalendarAlt className="w-3 h-3" />
            <time dateTime={PUBLISHED}>{t("meta.date")}</time>
          </span>
          <span className="flex items-center gap-1">
            <FaClock className="w-3 h-3" />
            {t("meta.read-time")}
          </span>
          <span className="flex items-center gap-1 px-3 py-1 bg-accent/10 border-border rounded-full border font-medium">
            <FaTag className="w-3 h-3" />
            {t("meta.category")}
          </span>
        </div>
      </PageHeader>

      <Card hover={false} className="anim-fade-up">
        <CardContent className="p-2 md:p-6">
          <article lang={lng} className="space-y-12 text-text-secondary leading-relaxed">
            <section>
              {list(t, "opener.lead").map((line, i) => (
                <p
                  key={line}
                  className={`text-xl text-foreground font-semibold ${i > 0 ? "mt-1" : ""}`}
                >
                  {line}
                </p>
              ))}
              <div className="mt-4">
                <Paragraphs items={list(t, "opener.before-chat")} />
              </div>
              <ChatBox label={t("opener.chat-label")}>
                <Bubble from={t("opener.boss-name")}>{t("opener.boss-message")}</Bubble>
                <Bubble from={t("opener.ai-name")} mine>
                  {t("opener.ai-message")}
                </Bubble>
              </ChatBox>
              <Paragraphs items={list(t, "opener.after-chat")} />
            </section>

            <section>
              <H2>{t("what.title")}</H2>
              <Paragraphs items={list(t, "what.before-code")} />
              <CodeLine>{SHADOW_LINE}</CodeLine>
              <Paragraphs items={list(t, "what.after-code")} />
            </section>

            <section>
              <H2>{t("flow.title")}</H2>
              <p>{t("flow.intro")}</p>
              <FlowDiagram t={t} />
              <Paragraphs items={list(t, "flow.after")} />
            </section>

            <section>
              <H2>{t("example.title")}</H2>
              <Paragraphs items={list(t, "example.intro")} />
              <ChatBox label={t("example.incoming-label")}>
                <Bubble from={t("example.friend-name")}>{t("example.friend-message")}</Bubble>
              </ChatBox>
              <Paragraphs items={list(t, "example.middle")} />
              <ChatBox label={t("example.phone-label")}>
                <Bubble from={t("example.agent-name")} mine>
                  {t("example.agent-message")}
                </Bubble>
              </ChatBox>
              <Paragraphs items={list(t, "example.before-fact")} />
              <CodeLine>{FACT_LINE}</CodeLine>
              <Paragraphs items={list(t, "example.after-fact")} />
            </section>

            <section>
              <H2>{t("teach.title")}</H2>
              <Paragraphs items={list(t, "teach.paragraphs")} />
            </section>

            <section>
              <H2>{t("next.title")}</H2>
              <Paragraphs items={list(t, "next.paragraphs")} />
            </section>

            <section>
              <H2>{t("brakes.title")}</H2>
              <p>{t("brakes.modes-intro")}</p>
              <BulletList items={list(t, "brakes.modes")} />
              <p className="mt-4">{t("brakes.pin")}</p>
              <p className="mt-4">{t("brakes.checks-intro")}</p>
              <BulletList items={list(t, "brakes.checks")} />
              <p className="mt-4">{t("brakes.outro")}</p>
            </section>

            <section>
              <H2>{t("try.title")}</H2>
              <p>{t("try.intro")}</p>
              <ol className="mt-4 space-y-3 list-decimal pl-6">
                {list(t, "try.steps").map((text) => (
                  <li key={text}>
                    <Rich text={text} />
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <H2>{t("lesson.title")}</H2>
              <Paragraphs items={list(t, "lesson.paragraphs")} />
              <div className="mt-6 p-5 bg-secondary/10 border border-secondary/40 rounded-lg">
                <p className="text-foreground font-semibold text-lg text-center">
                  {t("lesson.quote")}
                </p>
              </div>
              <p className="mt-6">
                <Rich text={t("lesson.next-step")} />
              </p>
            </section>

            <section>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                {TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-accent/10 border-border rounded-full text-sm border font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </section>
          </article>
        </CardContent>
      </Card>

      <Section id="bottom-nav" ariaLabel="Bottom navigation" animate={false} className="mt-8">
        {backLink}
      </Section>
    </PageLayout>
  );
}
