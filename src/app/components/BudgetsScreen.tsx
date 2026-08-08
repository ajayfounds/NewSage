import { useState } from "react";
import { toast } from "sonner";
import { Icon, IconKey } from "./icons";
import BottomTabBar, { TabKey } from "./BottomTabBar";
import { Screen, ScreenBody, ScreenHeader, StatDisplay, SectionTitle, Rule, Meter, Sheet, Field, Button, Tag, inr } from "./ui/primitives";

type CategoryBudget = { id: string; name: string; icon: IconKey; spent: number; limit: number };

const INITIAL: CategoryBudget[] = [
  { id: "shopping", name: "Shopping", icon: "bag", spent: 12400, limit: 10000 },
  { id: "bills", name: "Bills & Utilities", icon: "wallet", spent: 9800, limit: 12000 },
  { id: "food", name: "Food & Dining", icon: "coffee", spent: 8200, limit: 10000 },
  { id: "transport", name: "Transport", icon: "car", spent: 3100, limit: 6000 },
  { id: "health", name: "Health", icon: "pulse", spent: 2740, limit: 8000 },
  { id: "entertainment", name: "Entertainment", icon: "film", spent: 2300, limit: 5000 },
];

type Props = { onNavigate?: (tab: TabKey) => void; onBack?: () => void };

export default function BudgetsScreen({ onNavigate, onBack }: Props = {}) {
  const [categories, setCategories] = useState(INITIAL);
  const [editing, setEditing] = useState<CategoryBudget | null>(null);
  const [draft, setDraft] = useState("");

  const monthlyBudget = 60000;
  const totalSpent = categories.reduce((s, c) => s + c.spent, 0);
  const remaining = monthlyBudget - totalSpent;

  const save = () => {
    const n = Number(draft);
    if (!editing || !n || n <= 0) return toast.error("Enter a limit");
    setCategories((cs) => cs.map((c) => (c.id === editing.id ? { ...c, limit: n } : c)));
    toast.success(`${editing.name} limit set to ${inr(n)}`);
    setEditing(null);
  };

  return (
    <Screen tabBar={<BottomTabBar active="insights" onNavigate={(k) => onNavigate?.(k)} onScan={() => toast("Scan & Pay")} />}>
      <ScreenHeader title="Budgets" onBack={onBack} />

      <ScreenBody>
        <div className="pt-4 pb-7">
          <StatDisplay
            value={inr(remaining)}
            label="Left to spend"
            ornaments={false}
            caption={`${inr(totalSpent)} of ${inr(monthlyBudget)} spent · 18 days left`}
          />
          <div className="mt-5 mx-auto" style={{ maxWidth: 240 }}>
            <Meter value={(totalSpent / monthlyBudget) * 100} tone="ink" />
          </div>
        </div>

        <Rule className="mb-7" />

        <SectionTitle className="mb-4">By category</SectionTitle>

        <div className="space-y-6">
          {categories.map((cat) => {
            const pct = Math.round((cat.spent / cat.limit) * 100);
            const over = pct > 100;
            const close = pct >= 80 && pct <= 100;
            return (
              <button
                key={cat.id}
                onClick={() => { setDraft(String(cat.limit)); setEditing(cat); }}
                className="w-full text-left active:opacity-60 transition-opacity"
                aria-label={`Edit ${cat.name} budget`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <Icon name={cat.icon} size={18} strokeWidth={1.8} />
                  <span
                    className="flex-1 min-w-0 truncate"
                    style={{ fontSize: "var(--text-title-md)", lineHeight: "var(--lh-title-md)", fontWeight: 600 }}
                  >
                    {cat.name}
                  </span>
                  {over && <Tag tone="error">Over</Tag>}
                  {close && <Tag tone="ink">Close</Tag>}
                </div>

                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <span className="tnum" style={{ fontSize: "var(--text-body-md)", color: "var(--body)" }}>
                    {inr(cat.spent)} of {inr(cat.limit)}
                  </span>
                  <span
                    className="tnum shrink-0"
                    style={{ fontSize: "var(--text-body-sm)", fontWeight: 600, color: over ? "var(--error)" : "var(--muted)" }}
                  >
                    {pct}%
                  </span>
                </div>

                <Meter value={pct} tone={over ? "error" : "ink"} />
              </button>
            );
          })}
        </div>
      </ScreenBody>

      <Sheet
        open={!!editing}
        onClose={() => setEditing(null)}
        title={editing ? editing.name : ""}
        description={editing ? `You've spent ${inr(editing.spent)} in this category so far.` : undefined}
      >
        <Field label="Monthly limit" value={draft} onChange={setDraft} numeric prefix="₹" />
        <div className="mt-6">
          <Button onClick={save}>Save</Button>
        </div>
      </Sheet>
    </Screen>
  );
}
