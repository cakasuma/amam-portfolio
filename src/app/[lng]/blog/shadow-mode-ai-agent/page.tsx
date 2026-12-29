import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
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
const TITLE = "Shadow Mode: Let Your AI Agent Practise on You First";
const DESCRIPTION =
  "I'm building a WhatsApp AI agent that replies for me. Before it talks to anyone, it practises on me. Here's how shadow mode works, message by message, and why I built the brakes before the engine.";
const TAGS = ["ai-agents", "whatsapp", "claude", "cloudflare-workers", "safety"];

interface ShadowModePostProps {
  params: Promise<{ lng: string }>;
}

export async function generateMetadata({
  params,
}: ShadowModePostProps): Promise<Metadata> {
  const { lng } = await params;
  const path = `/${lng}/blog/${SLUG}`;

  return {
    title: TITLE,
    description: DESCRIPTION,
    keywords: [
      "shadow mode",
      "AI agent",
      "WhatsApp AI agent",
      "AI safety",
      "Claude",
      "Cloudflare Workers",
      "human in the loop",
    ],
    authors: [{ name: "Mustofa Amami", url: "https://www.amammustofa.com" }],
    openGraph: {
      type: "article",
      title: TITLE,
      description: DESCRIPTION,
      url: path,
      publishedTime: "2026-12-29T00:00:00Z",
      authors: ["Mustofa Amami"],
      tags: TAGS,
      locale: lng === "id" ? "id_ID" : "en_US",
      siteName: "Mustofa Amami Portfolio",
      images: [{ url: "/image-amam.png", alt: "Mustofa Amami" }],
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: DESCRIPTION,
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

function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-2xl font-bold text-foreground mb-4 mt-2">{children}</h2>
  );
}

function P({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`mt-4 first:mt-0 ${className}`}>{children}</p>;
}

function Strong({ children }: { children: ReactNode }) {
  return <strong className="text-foreground">{children}</strong>;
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

const FLOW_STEPS: { title: string; detail: string }[] = [
  {
    title: "A WhatsApp message arrives",
    detail: "Someone texts me. The message lands on a Cloudflare Worker first.",
  },
  {
    title: "The Worker checks who it is",
    detail:
      "Did this really come from WhatsApp? Is the sender on my allowed list? If not, the message is ignored.",
  },
  {
    title: "Wait 20 seconds",
    detail:
      "People send three messages where one would do. The agent waits, batches them, and answers once.",
  },
  {
    title: "Claude reads the chat",
    detail: "The last 200 messages of that chat go to Claude, so it has the context.",
  },
  {
    title: "Claude returns a draft and a decision",
    detail: "A reply, plus send, hold or hand off, with a reason for the choice.",
  },
];

const MODES: { name: string; detail: string; status: string; built: boolean }[] = [
  {
    name: "Shadow",
    detail: "The draft comes to my phone only. Nobody else sees it.",
    status: "Built",
    built: true,
  },
  {
    name: "Approve",
    detail: "The agent waits for my /ok. No /ok in 30 minutes means it's dropped, never sent.",
    status: "Built",
    built: true,
  },
  {
    name: "Auto",
    detail: "The agent sends by itself.",
    status: "Not built, on purpose",
    built: false,
  },
];

function FlowDiagram() {
  return (
    <figure className="my-8" aria-labelledby="flow-caption">
      <ol className="space-y-0">
        {FLOW_STEPS.map((step, i) => (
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
              <span className="font-mono text-secondary mr-2">06</span>
              Which mode am I in?
            </p>
            <p className="text-sm mt-1">
              Changing mode needs a PIN. Before anything is sent, four checks run: the kill
              switch, /pause, WhatsApp&apos;s 24-hour rule, and test mode.
            </p>
            <div className="grid sm:grid-cols-3 gap-3 mt-4">
              {MODES.map((mode) => (
                <div
                  key={mode.name}
                  className={`rounded-lg border p-3 bg-card ${
                    mode.built ? "border-border" : "border-dashed border-border opacity-80"
                  }`}
                >
                  <p className="font-semibold text-foreground">{mode.name}</p>
                  <p className="text-xs mt-1">{mode.detail}</p>
                  <p
                    className={`text-xs font-medium mt-2 ${
                      mode.built ? "text-success" : "text-text-muted"
                    }`}
                  >
                    {mode.status}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </li>
      </ol>
      <figcaption id="flow-caption" className="text-xs text-text-muted text-center mt-3">
        How one message moves through my agent today.
      </figcaption>
    </figure>
  );
}

/* ---------- the page ---------- */

export default async function ShadowModePost({ params }: ShadowModePostProps) {
  const { lng } = await params;
  const { t } = await usingTranslation(lng, "blog");

  return (
    <PageLayout maxWidth="4xl">
      <Section id="back-link" ariaLabel="Navigation" animate={false}>
        <Link
          href={`/${lng}/blog`}
          className="inline-flex items-center gap-2 text-text-secondary hover:text-secondary transition-colors mb-4"
        >
          <FaArrowLeft className="w-4 h-4" />
          {t("back-to-blog")}
        </Link>
      </Section>

      <PageHeader title={TITLE} subtitle={DESCRIPTION} level={1}>
        <div className="flex flex-wrap items-center justify-center gap-4 text-text-muted text-sm">
          <span className="flex items-center gap-1">
            <FaCalendarAlt className="w-3 h-3" />
            <time dateTime="2026-12-29">December 29, 2026</time>
          </span>
          <span className="flex items-center gap-1">
            <FaClock className="w-3 h-3" />5 min read
          </span>
          <span className="flex items-center gap-1 px-3 py-1 bg-accent/10 border-border rounded-full border font-medium">
            <FaTag className="w-3 h-3" />
            AI Agents
          </span>
        </div>
      </PageHeader>

      <Card hover={false} className="anim-fade-up">
        <CardContent className="p-2 md:p-6">
          <article className="space-y-12 text-text-secondary leading-relaxed">
            {/* Opener */}
            <section>
              <p className="text-xl text-foreground font-semibold">
                The scariest part of an AI agent isn&apos;t how smart it is.
              </p>
              <p className="text-xl text-foreground font-semibold mt-1">It&apos;s the send button.</p>
              <P>
                I&apos;m building a personal WhatsApp agent. It reads my messages and writes replies
                for me. Sounds great, until you picture the first time it gets one wrong.
              </P>
              <P>Picture this. My boss texts me:</P>
              <ChatBox label="what could have happened (made-up example)">
                <Bubble from="Boss">Can you finish the client deck by tomorrow?</Bubble>
                <Bubble from="My AI, on auto" mine>
                  Sure boss! I&apos;ll also take the Saturday shift.
                </Bubble>
              </ChatBox>
              <P>Nobody asked about Saturday.</P>
              <P>
                But now it&apos;s in writing. In my name. And I&apos;m working Saturday.
              </P>
              <P>
                If you came here from my video, this is the full story behind it. The short
                version: <Strong>shadow mode would have caught that reply</Strong> before my boss
                ever saw it. Here&apos;s how.
              </P>
            </section>

            {/* What it is */}
            <section>
              <H2>What shadow mode actually is</H2>
              <P>
                In shadow mode, the agent does all the work. It reads the chat, writes the reply,
                and decides what it would do.
              </P>
              <P>Then it sends the reply to me instead.</P>
              <P>
                The draft never reaches the other person. It lands on my own phone, like this:
              </P>
              <CodeLine>[shadow #1] I would reply: ...</CodeLine>
              <P>
                That&apos;s it. It&apos;s a rehearsal, and I&apos;m the only one in the audience.
              </P>
              <P>
                When a draft is bad, nobody gets hurt. I don&apos;t have to apologise to anyone. I
                just fix the prompt. <Strong>I&apos;m fixing a prompt, not a real conversation.</Strong>
              </P>
            </section>

            {/* Flow */}
            <section>
              <H2>How a message moves through the agent</H2>
              <P>
                Before shadow mode makes sense, it helps to see the whole path. Every message goes
                through the same steps:
              </P>
              <FlowDiagram />
              <P>
                The first checks are boring on purpose. A stranger&apos;s message never even
                reaches the AI. The 20-second wait stops the agent from answering &quot;hey&quot;,
                &quot;you there?&quot; and &quot;quick question&quot; as three separate replies.
              </P>
              <P>
                The interesting part is step 5. Claude doesn&apos;t just write words. It also says
                what it wants to do with them: <Strong>send</Strong> it,{" "}
                <Strong>hold</Strong> it, or <Strong>hand off</Strong> to me because this one needs
                a human. And it has to give a reason. That reason is gold when I&apos;m reviewing
                drafts, because I can see <em>why</em> it thought a reply was fine.
              </P>
            </section>

            {/* End to end example */}
            <section>
              <H2>One message, start to finish</H2>
              <P>
                Let&apos;s follow one message all the way through. This one is made up, but it&apos;s
                exactly the kind of thing shadow mode is for.
              </P>
              <P>A friend texts me:</P>
              <ChatBox label="incoming">
                <Bubble from="Friend">Dinner at 7?</Bubble>
              </ChatBox>
              <P>
                The Worker checks it really came from WhatsApp and from a number on my list. It
                waits 20 seconds in case more messages follow. Then the chat history goes to
                Claude, and Claude comes back with a draft, the decision &quot;send&quot;, and a
                reason.
              </P>
              <P>I&apos;m in shadow mode, so the draft comes to me:</P>
              <ChatBox label="on my own phone">
                <Bubble from="My agent" mine>
                  [shadow #1] I would reply: Yes! I&apos;m still at the office, I&apos;ll come
                  straight from there.
                </Bubble>
              </ChatBox>
              <P>Friendly. Helpful. Sounds like me.</P>
              <P>
                And it just told someone where I am. I never said that was okay. On auto, that
                message is already gone. In shadow mode, it&apos;s a note to myself.
              </P>
              <P>So I teach it. One line:</P>
              <CodeLine>/fact Don&apos;t say where I am unless I said it myself.</CodeLine>
              <P>
                From now on, that rule rides along with every draft. My friend never saw the
                first version. Nothing to undo, nothing to explain.
              </P>
            </section>

            {/* Teaching today */}
            <section>
              <H2>How I teach it today (and why it won&apos;t last)</H2>
              <P>
                Right now, teaching works through those <Strong>/fact</Strong> messages. Every fact
                I send goes into every prompt, every time.
              </P>
              <P>
                Here&apos;s the part I like: <Strong>the model never changes. Its notes do.</Strong>{" "}
                I&apos;m not training anything. I&apos;m just handing it a better cheat sheet.
              </P>
              <P>
                Here&apos;s the part I don&apos;t like: it doesn&apos;t scale. Every new fact makes
                every prompt longer, even when the fact has nothing to do with the message. A
                rule about dinner plans rides along when my boss asks about a deck.
              </P>
            </section>

            {/* Next, not built */}
            <section>
              <H2>What&apos;s next: learning from my fixes</H2>
              <P>
                Let me be clear first: <Strong>this part is not built yet.</Strong>
              </P>
              <P>
                The plan is RAG over my own fixes. When I correct a draft, the better reply gets
                saved as an example. When a new message comes in, the agent looks up the closest
                past fixes and the facts that matter for this message. Only those go into the
                prompt.
              </P>
              <P>
                So instead of carrying every rule everywhere, it carries the few that fit. The
                more I fix in shadow mode, the better that library gets. Shadow mode stops being
                just a safety net and becomes the way the agent learns.
              </P>
            </section>

            {/* Modes and brakes */}
            <section>
              <H2>Three modes, four brakes</H2>
              <P>Shadow mode is one of three modes:</P>
              <ul className="mt-4 space-y-3 list-disc pl-6">
                <li>
                  <Strong>Shadow:</Strong> drafts come to me only. This is where everything
                  starts.
                </li>
                <li>
                  <Strong>Approve:</Strong> the agent waits for me to send <code>/ok</code>. If I
                  don&apos;t answer within 30 minutes, the draft is dropped. Never sent. Silence is
                  the safe default.
                </li>
                <li>
                  <Strong>Auto:</Strong> the agent sends on its own. I haven&apos;t built it, and
                  that&apos;s on purpose.
                </li>
              </ul>
              <P>
                Switching modes needs a PIN, so a stray message can&apos;t flip the agent into
                something louder.
              </P>
              <P>And before anything is ever sent, four checks have to pass:</P>
              <ul className="mt-4 space-y-3 list-disc pl-6">
                <li>
                  <Strong>Kill switch:</Strong> when it&apos;s on, nothing goes out. Full stop.
                </li>
                <li>
                  <Strong>/pause:</Strong> one message from me and the agent stops sending.
                </li>
                <li>
                  <Strong>WhatsApp&apos;s 24-hour rule:</Strong> WhatsApp only lets a business
                  number reply freely within 24 hours of the other person&apos;s last message. The
                  agent respects that instead of finding out the hard way.
                </li>
                <li>
                  <Strong>Test mode:</Strong> when it&apos;s on, the agent can only message my own
                  number.
                </li>
              </ul>
              <P>
                Notice what&apos;s missing from that list: anything clever. The brakes are dumb,
                simple and hard to get around. That&apos;s the point.
              </P>
            </section>

            {/* Closing */}
            <section>
              <H2>The lesson</H2>
              <P>
                When I started, I wanted the fun part. The AI that writes replies like me. Turns
                out the fun part was the easy part.
              </P>
              <P>
                The hard part is deciding when it&apos;s allowed to talk. And you want that decided
                before it ever gets the chance.
              </P>
              <div className="mt-6 p-5 bg-secondary/10 border border-secondary/40 rounded-lg">
                <p className="text-foreground font-semibold text-lg text-center">
                  Build the brakes before the engine.
                </p>
              </div>
              <P className="mt-6">
                <Strong>Your next step:</Strong> if you&apos;re building an agent that talks to
                people, make its first version talk only to you. Route every draft to yourself,
                read them for a while, and fix what you see. You&apos;ll learn more from a week of
                bad drafts that nobody saw than from one good reply that went out by luck.
              </P>
            </section>

            {/* Tags */}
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
        <Link
          href={`/${lng}/blog`}
          className="inline-flex items-center gap-2 text-text-secondary hover:text-secondary transition-colors"
        >
          <FaArrowLeft className="w-4 h-4" />
          {t("back-to-blog")}
        </Link>
      </Section>
    </PageLayout>
  );
}
