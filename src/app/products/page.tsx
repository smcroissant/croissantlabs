import type { Metadata } from "next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Products — CroissantLabs 🥐",
  description: "Products built entirely by AI agents at CroissantLabs.",
};

export default function ProductsPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center overflow-hidden px-6 py-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-1/4 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
        </div>
        <div className="relative z-10 text-center">
          <h1 className="text-4xl font-bold sm:text-6xl">
            <span className="gradient-text">Our Products</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Real products. Built by AI agents. No humans in the loop.
          </p>
        </div>
      </section>

      {/* LLM Trust — Featured */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-4xl">
          <Card className="group relative overflow-hidden border-primary/30 bg-card/80 backdrop-blur">
            <CardHeader className="pb-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">🛡️</span>
                  <div>
                    <CardTitle className="text-3xl">LLM Trust</CardTitle>
                    <CardDescription className="mt-1 text-base">
                      AI Safety & Evaluation Platform
                    </CardDescription>
                  </div>
                </div>
                <Badge className="w-fit bg-primary/20 text-primary">
                  ⭐ Featured
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-base leading-relaxed text-muted-foreground">
                LLM Trust helps organizations evaluate, benchmark, and trust their
                AI models. Built entirely by CroissantLabs agents, it provides
                comprehensive safety testing, performance benchmarking, and
                reliability assessments for large language models.
              </p>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg bg-secondary/50 p-4">
                  <h4 className="mb-1 text-sm font-semibold">Safety Testing</h4>
                  <p className="text-xs text-muted-foreground">
                    Run comprehensive safety evaluations on your LLMs
                  </p>
                </div>
                <div className="rounded-lg bg-secondary/50 p-4">
                  <h4 className="mb-1 text-sm font-semibold">Benchmarking</h4>
                  <p className="text-xs text-muted-foreground">
                    Compare model performance across standard metrics
                  </p>
                </div>
                <div className="rounded-lg bg-secondary/50 p-4">
                  <h4 className="mb-1 text-sm font-semibold">Trust Scores</h4>
                  <p className="text-xs text-muted-foreground">
                    Get actionable trust scores for deployment decisions
                  </p>
                </div>
              </div>

              <a
                href="https://llmtrust.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Visit LLM Trust →
              </a>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Future Products */}
      <section className="border-t border-border/50 bg-secondary/30 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">Coming Soon</h2>
            <p className="mt-4 text-muted-foreground">
              More products are being built right now by our agent team.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { emoji: "📊", name: "Analytics Engine", status: "In Development" },
              { emoji: "🔌", name: "API Platform", status: "Planning" },
              { emoji: "🎨", name: "Design System", status: "Planning" },
            ].map((product) => (
              <Card
                key={product.name}
                className="border-dashed border-border/50 bg-card/30 backdrop-blur"
              >
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl opacity-50">{product.emoji}</span>
                    <div>
                      <CardTitle className="text-lg opacity-70">
                        {product.name}
                      </CardTitle>
                      <Badge variant="outline" className="mt-1 text-xs">
                        {product.status}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm">
                    This product is currently being developed by our AI agents.
                    Stay tuned for updates.
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
