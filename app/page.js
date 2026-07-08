import AppShell from "@/components/AppShell";
import { demoAccounts, getRecommendationsForAccount } from "@/lib/demoAccounts";
import {
  ArrowRight,
  BadgeEuro,
  CalendarDays,
  Compass,
  History,
  MapPin,
  PlaneTakeoff,
  Sparkles,
  Star,
  UserRound
} from "lucide-react";

const activeAccount = demoAccounts[0];
const recommendations = getRecommendationsForAccount(activeAccount, 3);
const recentTrips = activeAccount.travelHistory.slice(0, 2);

function Metric({ icon: Icon, label, value }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <p className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-500">
        <Icon className="h-4 w-4 text-ocean-600" aria-hidden="true" />
        {label}
      </p>
      <p className="text-xl font-semibold text-slate-950">{value}</p>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <AppShell active="dashboard">
      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
        <section>
          <p className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-ocean-700">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Dashboard
          </p>
          <h1 className="max-w-3xl text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
            Willkommen zurück, {activeAccount.name.split(" ")[0]}
          </h1>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Deine nächsten Reiseideen basieren auf Profil, Budget und bisheriger Reisehistorie.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="/planner"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-slate-950 px-4 py-2 font-semibold text-white transition hover:bg-ocean-700"
            >
              Neuen Plan erstellen
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`/profile/${activeAccount.id}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 font-semibold text-slate-700 transition hover:border-ocean-300 hover:text-ocean-700"
            >
              Profil öffnen
              <UserRound className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </section>

        <aside className="rounded-lg border border-white/80 bg-white p-5 shadow-soft">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-ocean-600 font-bold text-white">
              {activeAccount.avatar}
            </div>
            <div>
              <p className="font-semibold text-slate-950">{activeAccount.name}</p>
              <p className="text-sm text-slate-500">{activeAccount.city}</p>
            </div>
          </div>
          <div className="grid gap-3 text-sm">
            <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
              <span className="text-slate-500">Abflugort</span>
              <span className="font-semibold text-slate-900">{activeAccount.abflugort}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
              <span className="text-slate-500">Budget</span>
              <span className="font-semibold text-slate-900">{activeAccount.preferredBudget}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
              <span className="text-slate-500">Reiseart</span>
              <span className="font-semibold text-slate-900">{activeAccount.preferredTravelType}</span>
            </div>
          </div>
        </aside>
      </div>

      <section className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Metric icon={History} label="Reisehistorie" value={`${activeAccount.travelHistory.length} Reisen`} />
        <Metric icon={Compass} label="Interessen" value={activeAccount.interests.join(", ")} />
        <Metric icon={PlaneTakeoff} label="Startflughafen" value={activeAccount.abflugort} />
        <Metric icon={BadgeEuro} label="Standardbudget" value={activeAccount.preferredBudget} />
      </section>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section>
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <p className="mb-1 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-ocean-700">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Empfehlungen
              </p>
              <h2 className="text-2xl font-semibold text-slate-950">Passende Reiseideen</h2>
            </div>
            <a href="/recommendations" className="text-sm font-semibold text-ocean-700 hover:text-ocean-900">
              Alle ansehen
            </a>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {recommendations.map((item) => (
              <article key={item.destination} className="rounded-lg border border-slate-200 bg-white p-4">
                <p className="text-sm font-semibold text-ocean-700">{item.season}</p>
                <h3 className="mt-2 text-lg font-semibold text-slate-950">
                  {item.destination}, {item.country}
                </h3>
                <p className="mt-2 min-h-16 text-sm leading-6 text-slate-600">{item.reason}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href="/planner"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ocean-700 hover:text-ocean-900"
                >
                  Planen
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <p className="mb-1 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-ocean-700">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                Historie
              </p>
              <h2 className="text-2xl font-semibold text-slate-950">Letzte Reisen</h2>
            </div>
            <a href="/trips" className="text-sm font-semibold text-ocean-700 hover:text-ocean-900">
              Alle Reisen
            </a>
          </div>

          <div className="space-y-4">
            {recentTrips.map((trip) => (
              <article key={`${trip.destination}-${trip.year}`} className="rounded-lg border border-slate-200 bg-white p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="flex items-center gap-2 text-sm font-medium text-slate-500">
                      <MapPin className="h-4 w-4 text-ocean-600" aria-hidden="true" />
                      {trip.year} · {trip.days} Tage
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-slate-950">
                      {trip.destination}, {trip.country}
                    </h3>
                  </div>
                  <span className="flex items-center gap-1 rounded-lg bg-ocean-50 px-3 py-2 text-sm font-semibold text-ocean-700">
                    <Star className="h-4 w-4 fill-ocean-600 text-ocean-600" aria-hidden="true" />
                    {trip.rating}/5
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {trip.highlights.map((highlight) => (
                    <span key={highlight} className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                      {highlight}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
