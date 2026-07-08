import { demoAccounts } from "@/lib/demoAccounts";
import { UserRound } from "lucide-react";

function hrefForAccount(mode, accountId) {
  if (mode === "profile") {
    return `/profile/${accountId}`;
  }

  return `/${mode}?user=${accountId}`;
}

export default function AccountSwitcher({ activeId, mode = "profile", title = "Profil wechseln" }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4">
      <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
        <UserRound className="h-4 w-4 text-ocean-600" aria-hidden="true" />
        {title}
      </p>
      <div className="grid gap-2 sm:grid-cols-3">
        {demoAccounts.map((account) => {
          const isActive = account.id === activeId;

          return (
            <a
              key={account.id}
              href={hrefForAccount(mode, account.id)}
              className={`flex items-center gap-3 rounded-lg border p-3 text-left transition ${
                isActive
                  ? "border-slate-950 bg-slate-950 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-ocean-300 hover:bg-ocean-50"
              }`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
                  isActive ? "bg-white text-slate-950" : "bg-ocean-600 text-white"
                }`}
              >
                {account.avatar}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold">{account.name}</span>
                <span className={`block truncate text-xs ${isActive ? "text-slate-300" : "text-slate-500"}`}>
                  {account.preferredTravelType}
                </span>
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
