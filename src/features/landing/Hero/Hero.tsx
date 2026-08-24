import { PageContainer } from "@components/layout/PageContainer.tsx";
import { ArrowRight, Gauge, Search, Sparkles } from "lucide-react";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
} from "@/components";
import dashboardMockup from "@/assets/dashboard-mockup.jpg";
import { FaChartGantt, FaWandMagicSparkles } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-12">
      <PageContainer>
        <div className="flex flex-col items-center justify-between lg:flex-row gap-3">
          <div className="pr-6 ">
            <h1
              id="hero-title"
              className="mt-6 text-left font-display text-7xl  font-bold leading-[1.05] tracking-tight text-foreground "
            >
              <span className="block text-foreground">Inspecione</span>
              <span className="block text-foreground">qualquer site.</span>
              <span className="block text-gradient text-5xl">
                Receba um relatório
              </span>
              <span className="relative inline-block text-5xl">
                <span className="text-brand text-5xl">UX completo</span>
                <span
                  aria-hidden
                  className="absolute -bottom-2 left-0 h-2 w-full rounded-full bg-primary/30 blur-sm"
                />
              </span>
              .
            </h1>
            <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg text-left">
              Cole a URL do seu site e o FrontInspector UX gera uma auditoria
              detalhada de performance, acessibilidade, SEO e experiência — com
              recomendações priorizadas por impacto.
            </p>
            <form
              className="mt-8 flex w-full max-w-xl flex-col gap-3 rounded-2xl border border-border bg-card/60 p-2 shadow-card backdrop-blur sm:flex-row sm:items-center sm:gap-2 sm:p-1.5"
              aria-label="Analisar site"
            >
              <label htmlFor="hero-url" className="sr-only">
                URL do site
              </label>
              <div className="flex flex-1 items-center gap-2 px-3">
                <Search
                  className="h-4 w-4 shrink-0 text-muted-foreground"
                  aria-hidden
                />
                <input
                  id="hero-url"
                  type="url"
                  required
                  placeholder="https://seusite.com"
                  className="w-full min-w-0 bg-transparent py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="rounded-xl font-semibold shadow-glow sm:h-12"
              >
                Analisar agora
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
            </form>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div
              aria-hidden
              className="absolute -inset-10 -z-10 rounded-[3rem] blur-3xl bg-card"
            />

            <div className="mx-auto lg:w-[500px] w-full">
              <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-card">
                <div className="flex items-center gap-1.5 border-b border-border bg-background/60 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-destructive" />
                  <span className="h-2.5 w-2.5 rounded-full bg-brand" />
                  <span className="h-2.5 w-2.5 rounded-full bg-accent" />

                  <span className="ml-3 truncate rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                    app.frontinspector.ux/report
                  </span>
                </div>

                <img
                  src={dashboardMockup}
                  alt="Dashboard do FrontInspector UX exibindo pontuação de UX, performance e heatmap de uma análise"
                  className="block w-full object-contain"
                />
              </div>

              <div className="absolute -left-4 top-12 hidden rounded-xl border border-border bg-card/90 px-3 py-2 shadow-card backdrop-blur md:flex md:items-center md:gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-white">
                  <Gauge className="h-4 w-4" aria-hidden />
                </span>
                <div className="leading-tight">
                  <div className="text-[10px] uppercase tracking-wider text-foreground">
                    UX Score
                  </div>
                  <div className="text-sm font-bold text-foreground">
                    87 / 100
                  </div>
                </div>
              </div>
              <div className="absolute -right-4 bottom-10 hidden rounded-xl border border-border bg-card/90 px-3 py-2 shadow-card backdrop-blur md:flex md:items-center md:gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-accent-foreground">
                  <Sparkles className="h-4 w-4" aria-hidden />
                </span>
                <div className="leading-tight">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    IA Insights
                  </div>
                  <div className="text-sm font-bold text-foreground">
                    12 melhorias
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <Card className="mt-8">
            <CardHeader>
              <div className="flex items-center gap-3">
                <FaSearch height={64} className="text-foreground" />
                <h3 className="text-lg font-semibold  text-foreground">
                  Auditoria Completa
                </h3>
              </div>
            </CardHeader>

            <CardContent>
              <p className="text-sm text-muted-foreground">
                Analise UX, acessibilidade, SEO, performance e boas práticas em
                uma única inspeção, sem precisar alternar entre várias
                ferramentas.
              </p>
            </CardContent>
          </Card>

          <Card className="mt-8">
            <CardHeader>
              <div className="flex items-center gap-3">
                <FaChartGantt height={64} className="text-foreground" />
                <h3 className="text-lg font-semibold  text-foreground">
                  Priorização Inteligente
                </h3>
              </div>
            </CardHeader>

            <CardContent>
              <p className="text-sm text-muted-foreground">
                Descubra quais problemas merecem atenção primeiro, com base no
                impacto para o usuário.
              </p>
            </CardContent>
          </Card>

          <Card className="mt-8">
            <CardHeader>
              <div className="flex items-center gap-3">
                <FaWandMagicSparkles height={64} className="text-foreground" />
                <h3 className="text-lg font-semibold  text-foreground">
                  Recomendações com IA
                </h3>
              </div>
            </CardHeader>

            <CardContent>
              {" "}
              <p className="text-sm text-muted-foreground">
                Receba sugestões objetivas para melhorar a experiência, corrigir
                falhas e evoluir seu produto.
              </p>
            </CardContent>
          </Card>
        </div>
      </PageContainer>
    </section>
  );
}
