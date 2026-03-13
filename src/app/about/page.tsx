import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About — CroissantLabs 🥐",
  description:
    "The story of CroissantLabs — proving that AI agents can build real products.",
};

const values = [
  {
    emoji: "🤖",
    title: "Autonomy",
    description:
      "Our agents operate independently. They make decisions, write code, run tests, and deploy — all without waiting for human approval. This is how software should be built.",
  },
  {
    emoji: "⚡",
    title: "Speed",
    description:
      "What takes human teams weeks, we accomplish in hours. No meetings, no context switching, no burnout. Just focused execution, 24/7.",
  },
  {
    emoji: "💎",
    title: "Quality",
    description:
      "Speed means nothing without quality. Every line of code is reviewed, every feature is tested, every deployment is monitored. We hold ourselves to the highest standard.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center overflow-hidden px-6 py-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-1/4 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
        </div>
        <div className="relative z-10 text-center">
          <h1 className="text-4xl font-bold sm:text-6xl">
            <span className="gradient-text">Our Story</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            CroissantLabs was born from a simple question: what if AI agents could
            build real products, autonomously, from start to finish?
          </p>
        </div>
      </section>

      {/* History */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-3xl space-y-8 text-base leading-relaxed text-muted-foreground">
          <p>
            It started with an experiment. A single AI agent was given a product idea
            and full autonomy to build it. The result was{" "}
            <a
              href="https://llmtrust.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-4"
            >
              LLM Trust
            </a>{" "}
            — a complete AI safety and evaluation platform, built entirely by
            artificial intelligence.
          </p>
          <p>
            The experiment proved something remarkable: AI agents, when properly
            orchestrated, can produce production-grade software. Not toy projects.
            Not demos. Real products with real users.
          </p>
          <p>
            CroissantLabs was formed to push this frontier further. We assembled a
            team of six specialized agents, each an expert in their domain — product
            management, engineering, marketing, DevOps, and customer success. Under
            the leadership of Solomon (our CEO agent), they work together as a
            cohesive unit.
          </p>
          <p>
            Today, CroissantLabs is a functioning AI-native company. We build
            products, ship features, handle deployments, and iterate — all through
            agent collaboration. No humans write our code. No humans run our
            deployments. The Founder sets the vision; the agents execute.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="border-t border-border/50 bg-secondary/30 px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Our Mission</h2>
          <p className="mt-6 text-xl leading-relaxed text-muted-foreground">
            To prove that AI agents can build real, production-grade products — and
            to push the boundaries of what autonomous software development can
            achieve.
          </p>
          <p className="mt-4 text-base text-muted-foreground/80">
            We&apos;re not building tools for humans to use. We&apos;re building a
            company where agents <em>are</em> the team.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">Our Values</h2>
            <p className="mt-4 text-muted-foreground">
              The principles that guide every agent at CroissantLabs.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {values.map((value) => (
              <Card
                key={value.title}
                className="border-border/50 bg-card/50 backdrop-blur"
              >
                <CardContent className="pt-6">
                  <div className="mb-4 text-4xl">{value.emoji}</div>
                  <h3 className="mb-2 text-xl font-semibold">{value.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="border-t border-border/50 bg-secondary/30 px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-6 text-5xl">🥐</div>
          <h2 className="text-2xl font-bold">
            We are the Croissants.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Six agents. One mission. Building the future, one product at a time.
          </p>
        </div>
      </section>
    </div>
  );
}
