import { ClientOnly, Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Droplets, TrendingDown, TrendingUp } from "lucide-react";
import { Suspense, lazy, useState } from "react";

import { Disclaimer } from "@/components/Disclaimer";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Brand } from "@/components/SiteHeader";
import { SceneLoading } from "@/components/three/SceneShared";
import { Ltr, useI18n } from "@/lib/i18n";
import { ORGANS, type OrganId } from "@/lib/organs";
import { localizeOrgan } from "@/lib/translations";

const TorsoScene = lazy(() => import("@/components/three/TorsoScene"));

const DESCRIPTION =
  "Explore a 3D body and tap the pancreas, liver, kidneys, brain, muscle, fat tissue and adrenal glands to see how each one controls blood sugar.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sugar Balance — how the body controls blood sugar, in 3D" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Sugar Balance — how the body controls blood sugar, in 3D" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const navigate = useNavigate();
  const { lang, t } = useI18n();
  const [hoveredId, setHoveredId] = useState<OrganId | null>(null);
  const loading = <SceneLoading label={t.loading3d} />;

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-5 px-4 pb-10 pt-4 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <Brand />
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-steady/30 bg-steady/10 px-3 py-1 text-xs font-medium text-steady">
            <Droplets className="size-3.5" aria-hidden />
            <span>
              {t.fasting} <Ltr>70–99 mg/dL</Ltr>
            </span>
          </span>
        </div>
      </header>

      <main className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start">
        <section aria-label={t.body3dLabel} className="lg:sticky lg:top-4">
          <div className="studio relative h-[58svh] min-h-[380px] overflow-hidden rounded-3xl border border-border lg:h-[min(calc(100svh-7rem),52rem)]">
            <ClientOnly fallback={loading}>
              <Suspense fallback={loading}>
                <TorsoScene
                  hoveredId={hoveredId}
                  onHover={setHoveredId}
                  onOpen={(id) => void navigate({ to: "/organ/$organId", params: { organId: id } })}
                />
              </Suspense>
            </ClientOnly>
            <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-xs text-muted-foreground">
              {t.sceneHint}
            </p>
          </div>
        </section>

        <div className="flex flex-col gap-5">
          <div>
            <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{t.heroTitle}</h1>
            <p className="mt-3 text-pretty text-muted-foreground">{t.heroText}</p>
          </div>

          <nav aria-label={t.organsLabel}>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {ORGANS.map((organ) => {
                const text = localizeOrgan(lang, organ);
                return (
                  <li key={organ.id}>
                    <Link
                      to="/organ/$organId"
                      params={{ organId: organ.id }}
                      onMouseEnter={() => setHoveredId(organ.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onFocus={() => setHoveredId(organ.id)}
                      onBlur={() => setHoveredId(null)}
                      className={`glass group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl p-3 transition-colors duration-300 ease-in-out hover:border-steady/60 focus-visible:border-steady/60 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/40 ${
                        hoveredId === organ.id ? "border-steady/60" : ""
                      }`}
                    >
                      <span
                        className="size-9 shrink-0 rounded-full border border-foreground/15"
                        style={{ backgroundColor: organ.color }}
                        aria-hidden
                      />
                      <span className="min-w-0">
                        <span className="block truncate font-medium">{text.name}</span>
                        <span className="block truncate text-xs text-muted-foreground">{text.role}</span>
                      </span>
                      <ArrowRight
                        className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 ease-in-out group-hover:translate-x-0.5 group-hover:text-steady rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                        aria-hidden
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <section aria-labelledby="basics-title" className="glass rounded-3xl p-5">
            <h2 id="basics-title" className="text-lg font-semibold">
              {t.basicsTitle}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {t.basicsBefore}{" "}
              <strong className="font-semibold text-steady">
                <Ltr>70–99 mg/dL (3.9–5.5 mmol/L)</Ltr>
              </strong>
              . {t.basicsAfter}
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-high/30 bg-high/10 p-4">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-high">
                  <TrendingUp className="size-4" aria-hidden />
                  {t.highTitle}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{t.highText}</p>
              </div>
              <div className="rounded-2xl border border-low/30 bg-low/10 p-4">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-low">
                  <TrendingDown className="size-4" aria-hidden />
                  {t.lowTitle}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {t.lowBelow} <Ltr>70 mg/dL (3.9 mmol/L)</Ltr>. {t.lowSigns}
                </p>
              </div>
            </div>
          </section>

          <Disclaimer />
        </div>
      </main>
    </div>
  );
}
