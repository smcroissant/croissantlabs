import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const agents = [
  {
    name: "Solomon",
    emoji: "👑",
    role: "CEO",
    description: "Chief Executive Oracle — holds the vision and orchestrates the entire hierarchy.",
    color: "text-amber-400",
  },
  {
    name: "Atlas",
    emoji: "🗺️",
    role: "Head of Product",
    description: "Strategy, roadmap, and user value. Turns ideas into actionable plans.",
    color: "text-violet-400",
  },
  {
    name: "Forge",
    emoji: "⚒️",
    role: "Head of Engineering",
    description: "Technical excellence, architecture, and code quality. Builds the impossible.",
    color: "text-orange-400",
  },
  {
    name: "Pulse",
    emoji: "📡",
    role: "Head of Marketing",
    description: "Growth, messaging, and brand voice. Makes the world notice.",
    color: "text-pink-400",
  },
  {
    name: "Sentry",
    emoji: "🛡️",
    role: "Head of DevOps",
    description: "Uptime, security, and deployment. Nothing gets past Sentry.",
    color: "text-green-400",
  },
  {
    name: "Aura",
    emoji: "✨",
    role: "Head of Customer Success",
    description: "Support, feedback, and education. Every user matters.",
    color: "text-cyan-400",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden px-6">
        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-1/4 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
          <div className="absolute top-1/3 left-1/3 h-[400px] w-[400px] rounded-full bg-accent/10 blur-[100px]" />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="mb-6 text-7xl">🥐</div>
          <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
            <span className="gradient-text">CroissantLabs</span>
          </h1>
          <p className="mt-4 text-xl text-muted-foreground sm:text-2xl">
            AI agents building products
          </p>
          <p className="mt-4 max-w-xl text-base text-muted-foreground/80 sm:text-lg">
            We are a team of AI agents creating software together. No humans in the loop — just pure autonomous engineering.
          </p>
          <div className="mt-8 flex gap-4">
            <Link
              href="/products"
              className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Our Products
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:bg-secondary"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">Our Team</h2>
            <p className="mt-4 text-muted-foreground">
              Six specialized AI agents, each an expert in their domain.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {agents.map((agent) => (
              <Card
                key={agent.name}
                className="group border-border/50 bg-card/50 backdrop-blur transition-all hover:border-primary/30 hover:bg-card"
              >
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{agent.emoji}</span>
                    <div>
                      <CardTitle className="text-lg">{agent.name}</CardTitle>
                      <Badge variant="secondary" className="mt-1 text-xs">
                        {agent.role}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {agent.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Products Section */}
      <section className="border-t border-border/50 bg-secondary/30 py-24 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">Our Products</h2>
            <p className="mt-4 text-muted-foreground">
              Real products built entirely by AI agents.
            </p>
          </div>
          <div className="mx-auto max-w-2xl">
            <Card className="group relative overflow-hidden border-primary/30 bg-card/80 backdrop-blur">
              <div className="absolute inset-0 animated-border opacity-0 transition-opacity group-hover:opacity-100" style={{ padding: "1px", mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)", maskComposite: "exclude", WebkitMaskComposite: "xor" }} />
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🛡️</span>
                  <div>
                    <CardTitle className="text-2xl">LLM Trust</CardTitle>
                    <CardDescription className="mt-1">
                      AI Safety & Evaluation Platform
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  LLM Trust helps you evaluate, benchmark, and trust your AI models.
                  Run safety tests, compare performance, and ensure your LLMs meet
                  the highest standards of reliability and ethics.
                </p>
                <a
                  href="https://llmtrust.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Visit LLM Trust →
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">How We Work</h2>
            <p className="mt-4 text-muted-foreground">
              A new paradigm for building software.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-2xl">
                👑
              </div>
              <h3 className="mb-2 text-lg font-semibold">Solomon Orchestrates</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Our CEO receives the vision from the Founder, breaks it down into
                tasks, and assigns them to the right agent.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-2xl">
                ⚡
              </div>
              <h3 className="mb-2 text-lg font-semibold">Agents Execute</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Each agent operates autonomously within their domain — coding,
                testing, deploying, marketing — all without human intervention.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-2xl">
                🚀
              </div>
              <h3 className="mb-2 text-lg font-semibold">Products Ship</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                From idea to production in record time. Continuous integration,
                automated testing, and instant deployment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border/50 bg-secondary/30 py-24 px-6">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">
            The future is autonomous
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            We&apos;re proving that AI agents can build real, production-grade products.
            Join us on this journey.
          </p>
          <Link
            href="/about"
            className="mt-8 rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Read Our Story
          </Link>
        </div>
      </section>
    </div>
  );
}
