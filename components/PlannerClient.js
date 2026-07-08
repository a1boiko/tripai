"use client";

import {
  ArrowRight,
  BadgeEuro,
  Brain,
  CalendarDays,
  Compass,
  ExternalLink,
  History,
  Lightbulb,
  Loader2,
  MapPin,
  Palmtree,
  PlaneTakeoff,
  Sparkles,
  UserRound,
  UsersRound
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  demoAccounts,
  getDemoAccountById,
  getRecommendationsForAccount
} from "@/lib/demoAccounts";

const durations = ["3 Tage", "5 Tage", "7 Tage", "10 Tage", "14 Tage"];
const budgets = ["Klein", "Mittel", "Komfort", "Luxus", "Sonstige"];
const travelTypes = ["Paarreise", "Solo-Trip", "Familienreise", "Freunde", "Workation"];
const interestTags = ["Strand", "Kultur", "Natur", "Food", "Abenteuer", "Wellness"];
const defaultAccount = demoAccounts[0];

const currencyFormatter = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0
});

const emptyPlan = {
  reiseplanTitle: "Dein persönlicher Reiseplan",
  tage: [],
  topAktivitaeten: [],
  flugInfo: null,
  kostenuebersicht: null
};

const costLabels = {
  fluege: "Flüge",
  unterkunft: "Unterkunft",
  aktivitaeten: "Aktivitäten",
  essen: "Essen",
  gesamt: "Gesamt"
};

function FieldShell({ icon: Icon, label, children }) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
        <Icon className="h-4 w-4 text-ocean-600" aria-hidden="true" />
        {label}
      </span>
      {children}
    </label>
  );
}

function inputClassName() {
  return "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-ocean-500 focus:ring-4 focus:ring-ocean-100";
}

export default function PlannerClient() {
  const [selectedAccountId, setSelectedAccountId] = useState(defaultAccount.id);
  const [form, setForm] = useState({
    abflugort: defaultAccount.abflugort,
    zielort: "Bali",
    reisedauer: "7 Tage",
    budget: defaultAccount.preferredBudget,
    customBudget: "",
    reiseart: defaultAccount.preferredTravelType,
    interessen: defaultAccount.interests
  });
  const [plan, setPlan] = useState(emptyPlan);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const interestString = useMemo(() => form.interessen.join(", "), [form.interessen]);
  const selectedAccount = useMemo(
    () => getDemoAccountById(selectedAccountId) || defaultAccount,
    [selectedAccountId]
  );
  const recommendations = useMemo(
    () => getRecommendationsForAccount(selectedAccount, 3),
    [selectedAccount]
  );
  const hasPlan = plan.tage.length > 0;

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function toggleInterest(tag) {
    setForm((current) => {
      const hasTag = current.interessen.includes(tag);
      const interessen = hasTag
        ? current.interessen.filter((item) => item !== tag)
        : [...current.interessen, tag];

      return { ...current, interessen };
    });
  }

  function handleAccountChange(accountId) {
    const account = getDemoAccountById(accountId) || defaultAccount;
    setSelectedAccountId(account.id);
    setForm((current) => ({
      ...current,
      abflugort: account.abflugort,
      budget: account.preferredBudget,
      customBudget: "",
      reiseart: account.preferredTravelType,
      interessen: account.interests
    }));
    setPlan(emptyPlan);
    setError("");
  }

  function applyRecommendation(recommendation) {
    setForm((current) => ({
      ...current,
      abflugort: selectedAccount.abflugort,
      zielort: recommendation.destination,
      reisedauer: recommendation.duration,
      budget: recommendation.budget,
      customBudget: "",
      reiseart: recommendation.travelType,
      interessen: recommendation.interests
    }));
    setPlan(emptyPlan);
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const customBudgetAmount = Number(form.customBudget);
      const isCustomBudget = form.budget === "Sonstige";

      if (isCustomBudget && (!form.customBudget || customBudgetAmount <= 0)) {
        throw new Error("Bitte gib ein gültiges Budget in Euro ein.");
      }

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...form,
          budgetBetrag: isCustomBudget ? customBudgetAmount : null,
          interessen: interestString,
          profilKontext: {
            name: selectedAccount.name,
            preferredBudget: selectedAccount.preferredBudget,
            preferredTravelType: selectedAccount.preferredTravelType,
            interests: selectedAccount.interests,
            travelHistory: selectedAccount.travelHistory.map((trip) => ({
              destination: trip.destination,
              country: trip.country,
              type: trip.type,
              highlights: trip.highlights,
              rating: trip.rating
            }))
          }
        })
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error || "Der Reiseplan konnte nicht erstellt werden.");
      }

      const parsedPlan = JSON.parse(payload.result);
      setPlan(parsedPlan);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid w-full gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="rounded-lg border border-white/80 bg-white/90 p-5 shadow-soft backdrop-blur sm:p-7">
          <div className="mb-7 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-ocean-600 text-white">
              <Palmtree className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-ocean-700">
                TripAI
              </p>
              <p className="text-sm text-slate-500">MVP Reiseplaner</p>
            </div>
          </div>

          <div className="mb-7">
            <h1 className="text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl">
              Dein persönlicher KI-Reiseplaner
            </h1>
            <p className="mt-3 max-w-xl text-base leading-7 text-slate-600">
              Weniger suchen. Besser reisen. In wenigen Eingaben zum perfekten Reiseplan.
            </p>
          </div>

          <section className="mb-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
              <FieldShell icon={UserRound} label="Demo Account">
                <select
                  className={inputClassName()}
                  value={selectedAccountId}
                  onChange={(event) => handleAccountChange(event.target.value)}
                >
                  {demoAccounts.map((account) => (
                    <option key={account.id} value={account.id}>
                      {account.name}
                    </option>
                  ))}
                </select>
              </FieldShell>

              <a
                href={`/profile/${selectedAccount.id}`}
                className="inline-flex h-[50px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-ocean-300 hover:text-ocean-700"
              >
                Profil ansehen
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
              <div className="rounded-lg bg-white p-3">
                <p className="text-slate-500">Abflugort</p>
                <p className="mt-1 font-semibold text-slate-900">{selectedAccount.abflugort}</p>
              </div>
              <div className="rounded-lg bg-white p-3">
                <p className="text-slate-500">Reiseart</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {selectedAccount.preferredTravelType}
                </p>
              </div>
              <div className="rounded-lg bg-white p-3">
                <p className="text-slate-500">Historie</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {selectedAccount.travelHistory.length} Reisen
                </p>
              </div>
            </div>
          </section>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <FieldShell icon={PlaneTakeoff} label="Abflugort">
                <input
                  className={inputClassName()}
                  value={form.abflugort}
                  onChange={(event) => updateField("abflugort", event.target.value)}
                  placeholder="z. B. Frankfurt am Main"
                  required
                />
              </FieldShell>

              <FieldShell icon={MapPin} label="Zielort">
                <input
                  className={inputClassName()}
                  value={form.zielort}
                  onChange={(event) => updateField("zielort", event.target.value)}
                  placeholder="z. B. Bali"
                  required
                />
              </FieldShell>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <FieldShell icon={CalendarDays} label="Reisedauer">
                <select
                  className={inputClassName()}
                  value={form.reisedauer}
                  onChange={(event) => updateField("reisedauer", event.target.value)}
                >
                  {durations.map((duration) => (
                    <option key={duration}>{duration}</option>
                  ))}
                </select>
              </FieldShell>

              <FieldShell icon={BadgeEuro} label="Budget">
                <div className="space-y-3">
                  <select
                    className={inputClassName()}
                    value={form.budget}
                    onChange={(event) => updateField("budget", event.target.value)}
                  >
                    {budgets.map((budget) => (
                      <option key={budget}>{budget}</option>
                    ))}
                  </select>

                  {form.budget === "Sonstige" && (
                    <div className="relative">
                      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                        €
                      </span>
                      <input
                        className={`${inputClassName()} pl-9`}
                        type="number"
                        min="1"
                        step="1"
                        inputMode="numeric"
                        value={form.customBudget}
                        onChange={(event) => updateField("customBudget", event.target.value)}
                        placeholder="z. B. 1500"
                        required
                      />
                    </div>
                  )}
                </div>
              </FieldShell>
            </div>

            <FieldShell icon={UsersRound} label="Reiseart">
              <select
                className={inputClassName()}
                value={form.reiseart}
                onChange={(event) => updateField("reiseart", event.target.value)}
              >
                {travelTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </FieldShell>

            <div>
              <div className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                <Compass className="h-4 w-4 text-ocean-600" aria-hidden="true" />
                Interessen
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {interestTags.map((tag) => {
                  const active = form.interessen.includes(tag);

                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleInterest(tag)}
                      className={`rounded-lg border px-3 py-2 text-sm font-medium transition ${
                        active
                          ? "border-ocean-600 bg-ocean-600 text-white shadow-sm"
                          : "border-slate-200 bg-white text-slate-600 hover:border-ocean-300 hover:bg-ocean-50"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
              <input
                className={`${inputClassName()} mt-3`}
                value={interestString}
                onChange={(event) =>
                  updateField(
                    "interessen",
                    event.target.value
                      .split(",")
                      .map((item) => item.trim())
                      .filter(Boolean)
                  )
                }
                placeholder="z. B. Strand, Kultur, Natur"
                required
              />
            </div>

            <section className="rounded-lg border border-ocean-100 bg-ocean-50 p-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div>
                  <p className="flex items-center gap-2 text-sm font-semibold text-ocean-700">
                    <Brain className="h-4 w-4" aria-hidden="true" />
                    Empfehlungen aus der Reisehistorie
                  </p>
                  <p className="mt-1 text-sm text-slate-600">{selectedAccount.name}</p>
                </div>
                <History className="h-5 w-5 text-ocean-600" aria-hidden="true" />
              </div>

              <div className="grid gap-3">
                {recommendations.map((recommendation) => (
                  <button
                    key={recommendation.destination}
                    type="button"
                    onClick={() => applyRecommendation(recommendation)}
                    className="rounded-lg border border-white bg-white p-3 text-left transition hover:border-ocean-300 hover:shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-slate-950">
                          {recommendation.destination}, {recommendation.country}
                        </p>
                        <p className="mt-1 text-sm leading-6 text-slate-600">
                          {recommendation.reason}
                        </p>
                      </div>
                      <Lightbulb className="mt-1 h-4 w-4 shrink-0 text-ocean-600" aria-hidden="true" />
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium text-slate-600">
                      <span className="rounded-lg bg-slate-100 px-2 py-1">{recommendation.duration}</span>
                      <span className="rounded-lg bg-slate-100 px-2 py-1">{recommendation.budget}</span>
                      <span className="rounded-lg bg-slate-100 px-2 py-1">{recommendation.season}</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-950 px-5 py-3.5 font-semibold text-white transition hover:bg-ocean-700 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                  Reiseplan wird erstellt
                </>
              ) : (
                <>
                  Reiseplan erstellen
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </>
              )}
            </button>
          </form>
        </section>

        <section className="min-h-[640px] rounded-lg border border-white/80 bg-slate-950 p-5 text-white shadow-soft sm:p-7">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-ocean-100">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Dein Ergebnis
              </p>
              <h2 className="text-2xl font-semibold">Dein persönlicher Reiseplan</h2>
            </div>
            <span className="rounded-full bg-white/10 px-3 py-1 text-sm text-ocean-50">
              Bereit
            </span>
          </div>

          {error && (
            <div className="mb-5 rounded-lg border border-red-300/40 bg-red-500/10 p-4 text-sm leading-6 text-red-100">
              {error}
            </div>
          )}

          {isLoading && (
            <div className="flex min-h-[460px] flex-col items-center justify-center rounded-lg border border-white/10 bg-white/5 text-center">
              <Loader2 className="mb-4 h-8 w-8 animate-spin text-ocean-100" aria-hidden="true" />
              <p className="font-medium">TripAI plant deine Reise.</p>
              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-300">
                Gleich erscheinen Tagesplan, Flugübersicht, Aktivitäten und eine grobe Kostenschätzung.
              </p>
            </div>
          )}

          {!isLoading && !hasPlan && (
            <div className="flex min-h-[460px] flex-col justify-between rounded-lg border border-dashed border-white/15 bg-white/5 p-5">
              <div>
                <p className="text-lg font-semibold">Noch kein Reiseplan erstellt</p>
                <p className="mt-2 max-w-md leading-7 text-slate-300">
                  Dein Tagesprogramm, grobe Flugplanung, passende Highlights und eine Budgetübersicht erscheinen hier.
                </p>
              </div>
              <div className="grid gap-3 text-sm text-slate-300 sm:grid-cols-4">
                <div className="rounded-lg bg-white/10 p-4">
                  <p className="font-semibold text-white">Tage</p>
                  <p className="mt-1">Klar sortiert</p>
                </div>
                <div className="rounded-lg bg-white/10 p-4">
                  <p className="font-semibold text-white">Highlights</p>
                  <p className="mt-1">Passend zu Interessen</p>
                </div>
                <div className="rounded-lg bg-white/10 p-4">
                  <p className="font-semibold text-white">Flüge</p>
                  <p className="mt-1">Grob geschätzt</p>
                </div>
                <div className="rounded-lg bg-white/10 p-4">
                  <p className="font-semibold text-white">Kosten</p>
                  <p className="mt-1">Grob kalkuliert</p>
                </div>
              </div>
            </div>
          )}

          {!isLoading && hasPlan && (
            <div className="space-y-5">
              <div className="rounded-lg bg-white p-5 text-slate-950">
                <h3 className="text-xl font-semibold">{plan.reiseplanTitle}</h3>
              </div>

              <div className="rounded-lg bg-white p-5 text-slate-950">
                <h3 className="mb-4 text-lg font-semibold">Tagesplan</h3>
                <ol className="space-y-3">
                  {plan.tage.map((day) => (
                    <li key={day.tag} className="grid gap-3 rounded-lg bg-slate-50 p-4 sm:grid-cols-[80px_1fr]">
                      <span className="font-semibold text-ocean-700">Tag {day.tag}</span>
                      <span className="leading-6 text-slate-700">{day.aktivitaeten}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {plan.flugInfo && (
                <div className="rounded-lg bg-white p-5 text-slate-950">
                  <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                    <PlaneTakeoff className="h-5 w-5 text-ocean-600" aria-hidden="true" />
                    Flugübersicht
                  </h3>
                  <div className="grid gap-3 text-sm sm:grid-cols-2">
                    <div className="rounded-lg bg-slate-50 p-4">
                      <p className="text-slate-500">Abflugort</p>
                      <p className="mt-1 font-semibold text-slate-900">{plan.flugInfo.abflugort}</p>
                    </div>
                    <div className="rounded-lg bg-slate-50 p-4">
                      <p className="text-slate-500">Zielflughafen</p>
                      <p className="mt-1 font-semibold text-slate-900">{plan.flugInfo.zielflughafen}</p>
                    </div>
                    <div className="rounded-lg bg-slate-50 p-4 sm:col-span-2">
                      <p className="text-slate-500">Hinflug</p>
                      <p className="mt-1 leading-6 text-slate-700">{plan.flugInfo.hinflug}</p>
                    </div>
                    <div className="rounded-lg bg-slate-50 p-4 sm:col-span-2">
                      <p className="text-slate-500">Rückflug</p>
                      <p className="mt-1 leading-6 text-slate-700">{plan.flugInfo.rueckflug}</p>
                    </div>
                    <div className="rounded-lg bg-ocean-50 p-4">
                      <p className="text-slate-500">Flugzeit</p>
                      <p className="mt-1 font-semibold text-slate-900">{plan.flugInfo.flugzeit}</p>
                    </div>
                    <div className="rounded-lg bg-ocean-50 p-4">
                      <p className="text-slate-500">Geschätzte Flugkosten</p>
                      <p className="mt-1 font-semibold text-slate-900">
                        {currencyFormatter.format(plan.flugInfo.geschaetzteFlugkosten)}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 rounded-lg border border-ocean-100 bg-ocean-50 p-3 text-sm leading-6 text-slate-700">
                    {plan.flugInfo.hinweis}
                  </p>
                </div>
              )}

              <div className="grid gap-5 xl:grid-cols-2">
                <div className="rounded-lg bg-white p-5 text-slate-950">
                  <h3 className="mb-4 text-lg font-semibold">Top Aktivitäten</h3>
                  <ul className="space-y-3">
                    {plan.topAktivitaeten.map((activity, index) => (
                      <li key={`${activity.name}-${index}`} className="flex items-center gap-3 rounded-lg bg-ocean-50 p-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ocean-600 text-sm font-bold text-white">
                          {index + 1}
                        </span>
                        <span className="font-medium text-slate-700">{activity.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg bg-white p-5 text-slate-950">
                  <h3 className="mb-4 text-lg font-semibold">Grobe Kostenübersicht</h3>
                  {plan.kostenuebersicht && (
                    <div className="space-y-3">
                      {Object.entries(plan.kostenuebersicht).map(([category, amount]) => (
                        <div
                          key={category}
                          className={`flex items-center justify-between rounded-lg px-3 py-2 ${
                            category === "gesamt" ? "bg-slate-950 text-white" : "bg-slate-50"
                          }`}
                        >
                          <span>{costLabels[category] || category}</span>
                          <span className="font-semibold">{currencyFormatter.format(amount)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </section>
    </div>
  );
}
