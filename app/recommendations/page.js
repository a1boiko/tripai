import AppShell from "@/components/AppShell";
import AccountSwitcher from "@/components/AccountSwitcher";
import { demoAccounts, getDemoAccountById, getRecommendationsForAccount } from "@/lib/demoAccounts";
import { ArrowRight, BadgeEuro, Compass, MapPin, PlaneTakeoff, Sparkles } from "lucide-react";

export default async function RecommendationsPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const account = getDemoAccountById(resolvedSearchParams?.user) || demoAccounts[0];
  const recommendations = getRecommendationsForAccount(account, 6);

  return (
    <AppShell active="recommendations">
      <section className="mb-6 grid gap-6 lg:grid-cols-[1fr_0.95fr] lg:items-end">
        <div>
          <p className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-ocean-700">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Empfehlungen
          </p>
          <h1 className="text-3xl font-semibold text-slate-950 sm:text-4xl">
            Reiseideen für {account.name}
          </h1>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Diese Vorschläge kombinieren Interessen, Budget, Reiseart und Reisehistorie des aktiven Profils.
          </p>
        </div>
        <AccountSwitcher activeId={account.id} mode="recommendations" />
      </section>

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-ocean-600 font-bold text-white">
            {account.avatar}
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-slate-950">{account.name}</h2>
            <p className="mt-1 text-slate-500">
              {account.preferredBudget} · {account.preferredTravelType} · {account.interests.join(", ")}
            </p>
          </div>
        </div>
        <a
          href={`/profile/${account.id}`}
          className="inline-flex min-h-10 items-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-ocean-300 hover:text-ocean-700"
        >
          Profil öffnen
        </a>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {recommendations.map((item) => (
          <article key={`${account.id}-${item.destination}`} className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-ocean-700">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {item.destination}, {item.country}
            </p>
            <h3 className="text-xl font-semibold text-slate-950">{item.season}</h3>
            <p className="mt-3 min-h-16 text-sm leading-6 text-slate-600">{item.reason}</p>

            <div className="mt-4 grid gap-2 text-sm">
              <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
                <span className="flex items-center gap-2 text-slate-500">
                  <Compass className="h-4 w-4 text-ocean-600" aria-hidden="true" />
                  Reiseart
                </span>
                <span className="font-semibold text-slate-900">{item.travelType}</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
                <span className="flex items-center gap-2 text-slate-500">
                  <BadgeEuro className="h-4 w-4 text-ocean-600" aria-hidden="true" />
                  Budget
                </span>
                <span className="font-semibold text-slate-900">{item.budget}</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
                <span className="flex items-center gap-2 text-slate-500">
                  <PlaneTakeoff className="h-4 w-4 text-ocean-600" aria-hidden="true" />
                  Dauer
                </span>
                <span className="font-semibold text-slate-900">{item.duration}</span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span key={tag} className="rounded-lg bg-ocean-50 px-2.5 py-1 text-xs font-medium text-ocean-700">
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="/planner"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ocean-700 hover:text-ocean-900"
            >
              Im Planer öffnen
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
