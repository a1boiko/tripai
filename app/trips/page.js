import AppShell from "@/components/AppShell";
import AccountSwitcher from "@/components/AccountSwitcher";
import { demoAccounts, getDemoAccountById } from "@/lib/demoAccounts";
import { BadgeEuro, CalendarDays, Compass, MapPin, Star } from "lucide-react";

export default async function TripsPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const account = getDemoAccountById(resolvedSearchParams?.user) || demoAccounts[0];

  return (
    <AppShell active="trips">
      <section className="mb-6 grid gap-6 lg:grid-cols-[1fr_0.95fr] lg:items-end">
        <div>
          <p className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-ocean-700">
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            Meine Reisen
          </p>
          <h1 className="text-3xl font-semibold text-slate-950 sm:text-4xl">
            Reisehistorie von {account.name}
          </h1>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Diese Historie liefert TripAI die Grundlage für bessere Vorschläge und passendere Reisepläne.
          </p>
        </div>
        <AccountSwitcher activeId={account.id} mode="trips" />
      </section>

      <section className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-500">
            <MapPin className="h-4 w-4 text-ocean-600" aria-hidden="true" />
            Reisen
          </p>
          <p className="text-2xl font-semibold text-slate-950">{account.travelHistory.length}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-500">
            <BadgeEuro className="h-4 w-4 text-ocean-600" aria-hidden="true" />
            Standardbudget
          </p>
          <p className="text-2xl font-semibold text-slate-950">{account.preferredBudget}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-500">
            <Compass className="h-4 w-4 text-ocean-600" aria-hidden="true" />
            Reiseart
          </p>
          <p className="text-2xl font-semibold text-slate-950">{account.preferredTravelType}</p>
        </div>
      </section>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold text-slate-950">Vergangene Reisen</h2>
          <p className="mt-1 text-slate-500">{account.city} · {account.abflugort}</p>
        </div>
        <a
          href={`/profile/${account.id}`}
          className="inline-flex min-h-10 items-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-ocean-300 hover:text-ocean-700"
        >
          Profil öffnen
        </a>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {account.travelHistory.map((trip) => (
          <article key={`${account.id}-${trip.destination}`} className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="flex items-center gap-2 text-sm text-slate-500">
                  <CalendarDays className="h-4 w-4 text-ocean-600" aria-hidden="true" />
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

            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              <div className="rounded-lg bg-slate-50 px-3 py-2">
                <p className="text-slate-500">Budget</p>
                <p className="font-semibold text-slate-900">{trip.budget}</p>
              </div>
              <div className="rounded-lg bg-slate-50 px-3 py-2">
                <p className="text-slate-500">Reiseart</p>
                <p className="font-semibold text-slate-900">{trip.type}</p>
              </div>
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
    </AppShell>
  );
}
