import { useMemo, useState } from "react";
import { toast } from "sonner";
import { IconKey } from "./icons";
import BottomTabBar, { TabKey } from "./BottomTabBar";
import type { TransactionDetail } from "./TransactionDetailScreen";
import { Screen, ScreenBody, SearchPill, Row, Rule, SectionTitle, Meter, inr } from "./ui/primitives";

type Category = "Food & Dining" | "Transport" | "Shopping" | "Other";

type Tx = {
  id: string;
  merchant: string;
  icon: IconKey;
  amount: number;
  category: Category;
  time: string;
  day: "Today" | "Yesterday" | "Earlier";
  month: "Feb" | "Mar" | "Apr";
};

const INITIAL: Tx[] = [
  { id: "t1", merchant: "Swiggy", icon: "coffee", amount: 340, category: "Food & Dining", time: "1:30 PM", day: "Today", month: "Apr" },
  { id: "t2", merchant: "Third Wave Coffee", icon: "tea", amount: 180, category: "Food & Dining", time: "9:10 AM", day: "Today", month: "Apr" },
  { id: "t3", merchant: "Metro Recharge", icon: "train", amount: 200, category: "Transport", time: "7:50 PM", day: "Yesterday", month: "Apr" },
  { id: "t4", merchant: "Zepto", icon: "cart", amount: 640, category: "Shopping", time: "6:22 PM", day: "Yesterday", month: "Apr" },
  { id: "t5", merchant: "Uber", icon: "car", amount: 320, category: "Transport", time: "11:00 AM", day: "Earlier", month: "Mar" },
  { id: "t6", merchant: "Amazon", icon: "package", amount: 1499, category: "Shopping", time: "3:00 PM", day: "Earlier", month: "Feb" },
];

const MONTHS = ["Feb", "Mar", "Apr"] as const;

type Props = {
  onNavigate?: (tab: TabKey) => void;
  onOpenTransaction?: (tx: TransactionDetail) => void;
};

export default function ActivityScreen({ onNavigate, onOpenTransaction }: Props = {}) {
  const [txs] = useState<Tx[]>(INITIAL);
  const [month, setMonth] = useState<Tx["month"]>("Apr");

  const filtered = useMemo(() => txs.filter((t) => t.month === month), [txs, month]);
  const total = useMemo(() => filtered.reduce((s, t) => s + t.amount, 0), [filtered]);

  const byCategory = useMemo(() => {
    const m = new Map<Category, number>();
    filtered.forEach((t) => m.set(t.category, (m.get(t.category) ?? 0) + t.amount));
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [filtered]);

  const grouped = useMemo(() => {
    const g: Record<string, Tx[]> = { Today: [], Yesterday: [], Earlier: [] };
    filtered.forEach((t) => g[t.day].push(t));
    return g;
  }, [filtered]);

  const openTx = (t: Tx) =>
    onOpenTransaction?.({
      id: t.id,
      merchant: t.merchant,
      icon: t.icon,
      amount: t.amount,
      type: "debit",
      status: "completed",
      category: t.category,
      sourceAccount: "HDFC Savings",
      sourceMask: "4921",
      dateTime: `${t.day === "Today" ? "1 Apr 2025" : t.day === "Yesterday" ? "31 Mar 2025" : "29 Mar 2025"}, ${t.time}`,
      reference: "TXN8F2K9D4Q" + t.id.toUpperCase(),
      method: "UPI / Card",
    });

  return (
    <Screen tabBar={<BottomTabBar active="activity" onNavigate={(k) => onNavigate?.(k)} onScan={() => toast("Scan & Pay")} />}>
      <div className="shrink-0 px-6 pb-4 pt-1">
        <h1 className="mb-4">Activity</h1>

        {/* The global search pill, translated: Where / When / Who becomes
            What / When / Account, terminated by the accent orb. */}
        <SearchPill
          segments={[
            { label: "What", value: "Any merchant" },
            { label: "When", value: month },
          ]}
          onSegment={() => toast("Filter transactions")}
          onOrb={() => toast("Search transactions")}
        />
      </div>

      {/* Category strip — 32px pills, horizontally scrolling. */}
      <div className="shrink-0 flex gap-2 overflow-x-auto scrollbar-hide px-6 pb-4">
        {MONTHS.map((m) => {
          const active = m === month;
          return (
            <button
              key={m}
              onClick={() => setMonth(m)}
              className="shrink-0 transition-colors"
              style={{
                padding: "8px 18px",
                borderRadius: "var(--rounded-xl)",
                border: `1px solid ${active ? "var(--ink)" : "var(--hairline)"}`,
                background: active ? "var(--ink)" : "var(--canvas)",
                color: active ? "var(--canvas)" : "var(--ink)",
                fontSize: "var(--text-button-sm)",
                lineHeight: "var(--lh-button-sm)",
                fontWeight: 500,
              }}
            >
              {m}
            </button>
          );
        })}
      </div>

      <ScreenBody>
        <div className="flex items-baseline justify-between gap-3">
          <SectionTitle>Spent in {month}</SectionTitle>
          <span
            className="tnum shrink-0"
            style={{ fontSize: "var(--text-display-md)", lineHeight: 1.3, fontWeight: 700 }}
          >
            {inr(total)}
          </span>
        </div>

        {byCategory.length > 0 && (
          <div className="mt-4 space-y-3">
            {byCategory.slice(0, 3).map(([cat, amt]) => {
              const pct = total > 0 ? Math.round((amt / total) * 100) : 0;
              return (
                <div key={cat}>
                  <div className="flex items-baseline justify-between gap-3 mb-1.5">
                    <span
                      className="truncate"
                      style={{ fontSize: "var(--text-body-sm)", lineHeight: "var(--lh-body-sm)", color: "var(--body)" }}
                    >
                      {cat}
                    </span>
                    <span
                      className="tnum shrink-0"
                      style={{ fontSize: "var(--text-body-sm)", lineHeight: "var(--lh-body-sm)", fontWeight: 600 }}
                    >
                      {inr(amt)}
                      <span style={{ color: "var(--muted)", fontWeight: 400 }}> · {pct}%</span>
                    </span>
                  </div>
                  <Meter value={pct} tone="ink" />
                </div>
              );
            })}
          </div>
        )}

        <Rule className="my-7" />

        {(["Today", "Yesterday", "Earlier"] as const).map((day, gi, arr) => {
          const list = grouped[day];
          if (!list.length) return null;
          const isLastGroup = arr.slice(gi + 1).every((d) => grouped[d].length === 0);
          return (
            <section key={day}>
              <SectionTitle className="mb-1">{day}</SectionTitle>
              <div>
                {list.map((t, i) => (
                  <Row
                    key={t.id}
                    icon={t.icon}
                    title={t.merchant}
                    subtitle={`${t.time} · ${t.category}`}
                    value={`−${inr(t.amount)}`}
                    onClick={() => openTx(t)}
                    last={i === list.length - 1}
                  />
                ))}
              </div>
              {!isLastGroup && <Rule className="my-7" />}
            </section>
          );
        })}

        {filtered.length === 0 && (
          <p className="text-center mt-10" style={{ color: "var(--muted)" }}>
            Nothing in {month}
          </p>
        )}
      </ScreenBody>
    </Screen>
  );
}
