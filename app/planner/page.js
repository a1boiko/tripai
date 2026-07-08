import AppShell from "@/components/AppShell";
import PlannerClient from "@/components/PlannerClient";

export default function PlannerPage() {
  return (
    <AppShell active="planner">
      <PlannerClient />
    </AppShell>
  );
}
