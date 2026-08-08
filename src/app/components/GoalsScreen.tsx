import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Icon, IconKey } from "./icons";
import BottomTabBar, { TabKey } from "./BottomTabBar";
import { Screen, ScreenBody, ScreenHeader, StatDisplay, SectionTitle, Rule, Meter, Sheet, Field, Button, PillButton, Tag, inr } from "./ui/primitives";

export type Goal = {
  id: string;
  icon: IconKey;
  name: string;
  target: number;
  saved: number;
  monthly: number;
  byDate: string;
};

const GOAL_ICONS: IconKey[] = ["plane", "shield", "laptop", "target", "car", "bag"];

const DEFAULT_GOALS: Goal[] = [
  { id: "g1", icon: "plane", name: "Europe Trip", target: 60000, saved: 37200, monthly: 5000, byDate: "Dec 2025" },
  { id: "g2", icon: "shield", name: "Emergency Fund", target: 100000, saved: 35000, monthly: 3500, byDate: "Jun 2025" },
  { id: "g3", icon: "laptop", name: "MacBook Pro", target: 125000, saved: 25000, monthly: 2000, byDate: "Sep 2025" },
];

const monthsLeft = (g: Goal) => {
  const remaining = Math.max(0, g.target - g.saved);
  if (g.monthly <= 0) return "No monthly plan";
  const m = Math.ceil(remaining / g.monthly);
  return `${m} month${m === 1 ? "" : "s"} to go`;
};

type Props = { onNavigate?: (tab: TabKey) => void; onBack?: () => void };

export default function GoalsScreen({ onNavigate, onBack }: Props = {}) {
  const [goals, setGoals] = useState<Goal[]>(DEFAULT_GOALS);
  const [sheet, setSheet] = useState<null | { mode: "add" } | { mode: "contribute"; goal: Goal }>(null);
  const [draft, setDraft] = useState({ name: "", target: "", monthly: "", icon: "target" as IconKey });
  const [amount, setAmount] = useState("");

  const totals = useMemo(() => {
    const saved = goals.reduce((s, g) => s + g.saved, 0);
    const target = goals.reduce((s, g) => s + g.target, 0);
    return { saved, target, pct: target ? Math.round((saved / target) * 100) : 0 };
  }, [goals]);

  const addGoal = () => {
    const target = Number(draft.target);
    if (!draft.name.trim() || !target) return toast.error("Name and target are required");
    setGoals((gs) => [
      ...gs,
      { id: `g${Date.now()}`, icon: draft.icon, name: draft.name.trim(), target, saved: 0, monthly: Number(draft.monthly) || 0, byDate: "—" },
    ]);
    setDraft({ name: "", target: "", monthly: "", icon: "target" });
    setSheet(null);
    toast.success("Goal created");
  };

  const contribute = (goal: Goal) => {
    const n = Number(amount);
    if (!n || n <= 0) return toast.error("Enter an amount");
    setGoals((gs) => gs.map((g) => (g.id === goal.id ? { ...g, saved: Math.min(g.target, g.saved + n) } : g)));
    setAmount("");
    setSheet(null);
    toast.success(`${inr(n)} added to ${goal.name}`);
  };

  return (
    <Screen tabBar={<BottomTabBar active="insights" onNavigate={(k) => onNavigate?.(k)} onScan={() => toast("Scan & Pay")} />}>
      <ScreenHeader title="Goals" onBack={onBack} />

      <ScreenBody>
        <div className="pt-4 pb-7">
          <StatDisplay
            value={inr(totals.saved)}
            label="Saved so far"
            ornaments={false}
            caption={`${totals.pct}% of ${inr(totals.target)} across ${goals.length} goals`}
          />
          <div className="mt-5 mx-auto" style={{ maxWidth: 240 }}>
            <Meter value={totals.pct} tone="ink" />
          </div>
        </div>

        <Rule className="mb-7" />

        <SectionTitle className="mb-4">Your goals</SectionTitle>

        <div className="space-y-7">
          {goals.map((g) => {
            const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
            const done = pct >= 100;
            return (
              <div key={g.id}>
                <div className="flex items-center gap-3 mb-2">
                  <Icon name={g.icon} size={18} strokeWidth={1.8} />
                  <span
                    className="flex-1 min-w-0 truncate"
                    style={{ fontSize: "var(--text-title-md)", lineHeight: "var(--lh-title-md)", fontWeight: 600 }}
                  >
                    {g.name}
                  </span>
                  {done && <Tag tone="credit">Complete</Tag>}
                </div>

                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <span className="tnum" style={{ fontSize: "var(--text-body-md)", color: "var(--body)" }}>
                    {inr(g.saved)} of {inr(g.target)}
                  </span>
                  <span className="shrink-0" style={{ fontSize: "var(--text-body-sm)", color: "var(--muted)" }}>
                    {monthsLeft(g)}
                  </span>
                </div>

                <Meter value={pct} tone="ink" />

                <div className="mt-3">
                  <PillButton
                    tone="outline"
                    icon="plus"
                    onClick={() => { setAmount(String(g.monthly || 500)); setSheet({ mode: "contribute", goal: g }); }}
                  >
                    Add money
                  </PillButton>
                </div>
              </div>
            );
          })}
        </div>

        <Rule className="my-7" />

        <Button variant="secondary" icon="plus" onClick={() => setSheet({ mode: "add" })}>
          New goal
        </Button>
      </ScreenBody>

      <Sheet open={sheet?.mode === "add"} onClose={() => setSheet(null)} title="New goal">
        <div className="flex gap-2 flex-wrap mb-6">
          {GOAL_ICONS.map((k) => {
            const sel = draft.icon === k;
            return (
              <button
                key={k}
                onClick={() => setDraft({ ...draft, icon: k })}
                aria-label={`Icon ${k}`}
                className="flex items-center justify-center transition-colors"
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: "var(--rounded-full)",
                  border: `1px solid ${sel ? "var(--ink)" : "var(--hairline)"}`,
                  background: sel ? "var(--ink)" : "var(--canvas)",
                  color: sel ? "var(--canvas)" : "var(--ink)",
                }}
              >
                <Icon name={k} size={19} strokeWidth={1.8} />
              </button>
            );
          })}
        </div>
        <div className="space-y-4">
          <Field label="Goal name" value={draft.name} onChange={(v) => setDraft({ ...draft, name: v })} placeholder="Europe trip" />
          <Field label="Target" value={draft.target} onChange={(v) => setDraft({ ...draft, target: v })} numeric prefix="₹" placeholder="60,000" />
          <Field label="Save each month" value={draft.monthly} onChange={(v) => setDraft({ ...draft, monthly: v })} numeric prefix="₹" placeholder="5,000" />
        </div>
        <div className="mt-6">
          <Button onClick={addGoal}>Create goal</Button>
        </div>
      </Sheet>

      <Sheet
        open={sheet?.mode === "contribute"}
        onClose={() => setSheet(null)}
        title={sheet?.mode === "contribute" ? sheet.goal.name : ""}
      >
        <Field label="Amount" value={amount} onChange={setAmount} numeric prefix="₹" placeholder="500" />
        <div className="flex gap-2 mt-4">
          {[500, 1000, 2500].map((v) => (
            <PillButton key={v} tone="outline" onClick={() => setAmount(String(v))}>
              {inr(v)}
            </PillButton>
          ))}
        </div>
        <div className="mt-6">
          <Button onClick={() => sheet?.mode === "contribute" && contribute(sheet.goal)}>Add money</Button>
        </div>
      </Sheet>
    </Screen>
  );
}
