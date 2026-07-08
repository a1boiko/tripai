import { notFound } from "next/navigation";
import AppShell from "@/components/AppShell";
import AccountSwitcher from "@/components/AccountSwitcher";
import {
  ArrowLeft,
  BadgeEuro,
  CalendarDays,
  Compass,
  MapPin,
  PlaneTakeoff,
  Sparkles,
  Star,
  UserRound
} from "lucide-react";
import {
  demoAccounts,
  getDemoAccountById,
  getRecommendationsForAccount
} from "@/lib/demoAccounts";

export function generateStaticParams() {
  return demoAccounts.map((account) => ({
    userId: account.id
  }));
}

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="rounded-lg bg-slate-50 p-4">
      <p className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-500">
        <Icon className="h-4 w-4 text-ocean-600" aria-hidden="true" />
        {label}
      </p>
      <p className="font-semibold text-slate-950">{value}</p>
    </div>
  );
}

export default async function ProfilePage({ params }) {
  const { userId } = await params;
  const account = getDemoAccountById(userId);

  if (!account) {
    notFound();
  }

  const recommendations = getRecommendationsForAccount(account, 3);

  return (
    <AppShell active="profile">
      <div>
        <a
          href="/"
          className="mb-5 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-ocean-300 hover:text-ocean-700"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Zurück zum Dashboard
        </a>

        <div className="mb-6">
          <AccountSwitcher activeId={account.id} mode="profile" />
        </div>

        <section className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-lg border border-white/80 bg-white/90 p-5 shadow-soft sm:p-7">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-ocean-600 text-xl font-bold text-white">
                {account.avatar}
              </div>
              <div>
                <p className="mb-1 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-ocean-700">
                  <UserRound className="h-4 w-4" aria-hidden="true" />
                  Demo Profil
                </p>
                <h1 className="text-3xl font-semibold text-slate-950">{account.name}</h1>
                <p className="mt-1 text-slate-500">{account.email}</p>
              </div>
            </div>

            <p className="mb-6 leading-7 text-slate-600">{account.bio}</p>

            <div className="grid gap-3 sm:grid-cols-2">
              <InfoItem icon={MapPin} label="Wohnort" value={account.city} />
              <InfoItem icon={PlaneTakeoff} label="Abflugort" value={account.abflugort} />
              <InfoItem icon={BadgeEuro} label="Budget" value={account.preferredBudget} />
              <InfoItem icon={Compass} label="Reiseart" value={account.preferredTravelType} />
            </div>

            <div className="mt-6">
              <p className="mb-3 text-sm font-semibold text-slate-700">Interessen</p>
              <div className="flex flex-wrap gap-2">
                {account.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-lg bg-ocean-50 px-3 py-2 text-sm font-medium text-ocean-700"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <section className="rounded-lg border border-white/80 bg-slate-950 p-5 text-white shadow-soft sm:p-7">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-ocean-100">
                    <CalendarDays className="h-4 w-4" aria-hidden="true" />
                    Reisehistorie
                  </p>
                  <h2 className="text-2xl font-semibold">Vergangene Reisen</h2>
                </div>
                <a
                  href={`/trips?user=${account.id}`}
                  className="rounded-lg bg-white/10 px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  Alle Reisen
                </a>
              </div>
              <div className="space-y-3">
                {account.travelHistory.map((trip) => (
                  <article key={`${trip.destination}-${trip.year}`} className="rounded-lg bg-white p-4 text-slate-950">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold">
                          {trip.destination}, {trip.country}
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                          {trip.year} · {trip.days} Tage · {trip.type} · {trip.budget}
                        </p>
                      </div>
                      <span className="flex items-center gap-1 rounded-lg bg-ocean-50 px-3 py-2 text-sm font-semibold text-ocean-700">
                        <Star className="h-4 w-4 fill-ocean-600 text-ocean-600" aria-hidden="true" />
                        {trip.rating}/5
                      </span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {trip.highlights.map((highlight) => (
                        <span key={highlight} className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm text-slate-600">
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-lg border border-white/80 bg-white/90 p-5 shadow-soft sm:p-7">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-ocean-700">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    Empfehlungen
                  </p>
                  <h2 className="text-2xl font-semibold text-slate-950">Aus der Historie abgeleitet</h2>
                </div>
                <a
                  href={`/recommendations?user=${account.id}`}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-ocean-300 hover:text-ocean-700"
                >
                  Alle Ideen
                </a>
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                {recommendations.map((item) => (
                  <article key={item.destination} className="rounded-lg border border-slate-200 bg-white p-4">
                    <p className="text-sm font-semibold text-ocean-700">{item.season}</p>
                    <h3 className="mt-2 text-lg font-semibold text-slate-950">
                      {item.destination}, {item.country}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.reason}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
