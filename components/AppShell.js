"use client";

import {
  Compass,
  LayoutDashboard,
  Map,
  Palmtree,
  Sparkles,
  UserRound
} from "lucide-react";

const navigationItems = [
  { id: "dashboard", label: "Dashboard", href: "/", icon: LayoutDashboard },
  { id: "planner", label: "Planer", href: "/planner", icon: Compass },
  { id: "trips", label: "Reisen", href: "/trips", icon: Map },
  { id: "recommendations", label: "Empfehlungen", href: "/recommendations", icon: Sparkles },
  { id: "profile", label: "Profile", href: "/profile/maya", icon: UserRound }
];

export default function AppShell({ active, children }) {
  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#f8fbff_0%,#eefdfc_55%,#f6f8fb_100%)] px-4 py-5 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <header className="mb-6 flex flex-col gap-4 border-b border-slate-200/80 pb-5 lg:flex-row lg:items-center lg:justify-between">
          <a href="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-ocean-600 text-white">
              <Palmtree className="h-6 w-6" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-semibold uppercase tracking-[0.16em] text-ocean-700">
                TripAI
              </span>
              <span className="block text-sm text-slate-500">Persönlicher KI-Reiseplaner</span>
            </span>
          </a>

          <nav className="flex gap-2 overflow-x-auto pb-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.id === active;

              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition ${
                    isActive
                      ? "border-slate-950 bg-slate-950 text-white"
                      : "border-slate-200 bg-white text-slate-600 hover:border-ocean-300 hover:text-ocean-700"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {item.label}
                </a>
              );
            })}
          </nav>
        </header>

        {children}
      </div>
    </main>
  );
}
