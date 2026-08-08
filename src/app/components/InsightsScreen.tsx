import { useState } from "react";
import { toast } from "sonner";
import { Icon, IconKey } from "./icons";
import BottomTabBar, { TabKey } from "./BottomTabBar";
import { Screen, ScreenBody, StatDisplay, SectionTitle, SectionHead, Segmented, Row, InsetGroup, Card, Rule, Meter, inrShort, inr } from "./ui/primitives";

type MonthData = { month: string; income: number; spending: number };

const CASH_FLOW: MonthData[] = [
  { month: "Nov", income: 58000, spending: 42300 },
  { month: "Dec", income: 58000, spending: 51200 },
  { month: "Jan", income: 58000, spending: 48900 },
  { month: "Feb", income: 62000, spending: 52100 },
  { month: "Mar", income: 58000, spending: 49600 },
  { month: "Apr", income: 58000, spending: 40540 },
];

const CATEGORIES: { name: string; icon: IconKey; amount: number }[] = [
  { name: "Shopping", icon: "bag", amount: 12400 },
  { name: "Bills & Utilities", icon: "wallet", amount: 9800 },
  { name: "Food & Dining", icon: "coffee", amount: 8200 },
  { name: "Transport", icon: "car", amount: 3100 },
  { name: "Health", icon: "pulse", amount: 2740 },
  { name: "Entertainment", icon: "film", amount: 2300 },
];

const PERIODS = ["Month", "3 months", "Year"] as const;

type Props = { onNavigate?: (tab: TabKey | "budgets" | "goals" | "pulse") => void };

export default function InsightsScreen({ onNavigate }: Props = {}) {
  const [period, setPeriod] = useState<(typeof PERIODS)[number]>("Month");

  const income = 116000;
  const spent = 98540;
  const net = income - spent;
  const totalCat = CATEGORIES.reduce((s, c) => s + c.amount, 0);
  const maxFlow = Math.max(...CASH_FLOW.map((m) => Math.max(m.income, m.spending)));

  return (
    <Screen tabBar={<BottomTabBar active="insights" onNavigate={(k) => onNavigate?.(k)} onScan={() => toast("Scan & Pay")} />}>
      <div className="shrink-0 px-6 pb-3 pt-1">
        <h1>Insights</h1>
      </div>

      <div className="shrink-0 px-5 pb-4">
        <Segmented options={PERIODS.map((p) => ({ value: p, label: p }))} value={period} onChange={setPeriod} />
      </div>

      <ScreenBody>
        <div className="pt-1 pb-6">
          <StatDisplay value={`+${inr(net)}`} label="Net this month" caption={`${inr(income)} in · ${inr(spent)} out`} />
        </div>

        <InsetGroup>
          <Row title="Budgets" subtitle="1 category over limit" icon="sliders" onClick={() => onNavigate?.("budgets")} trailing={<Icon name="chevron-right" size={18} strokeWidth={2} />} />
          <Row title="Goals" subtitle="3 active · ₹97,200 saved" icon="target" onClick={() => onNavigate?.("goals")} trailing={<Icon name="chevron-right" size={18} strokeWidth={2} />} />
          <Row title="Weekly check-in" subtitle="Week 14 · not done yet" icon="pulse" onClick={() => onNavigate?.("pulse")} trailing={<Icon name="chevron-right" size={18} strokeWidth={2} />} last />
        </InsetGroup>

        <div className="mt-8" />

        <SectionTitle className="mb-3">Cash flow</SectionTitle>
        <Card>
          <div className="flex items-end justify-between gap-2" style={{ height: 132 }}>
            {CASH_FLOW.map((m) => (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-2 h-full">
                <div className="flex-1 w-full flex items-end justify-center gap-[3px]">
                  <div style={{ width: "42%", height: `${(m.income / maxFlow) * 100}%`, background: "var(--ink)", borderRadius: "4px 4px 0 0" }} title={`In ${inr(m.income)}`} />
                  <div style={{ width: "42%", height: `${(m.spending / maxFlow) * 100}%`, background: "var(--surface-strong)", borderRadius: "4px 4px 0 0" }} title={`Out ${inr(m.spending)}`} />
                </div>
                <span style={{ fontSize: "var(--text-caption)", lineHeight: 1.2, color: "var(--muted)" }}>{m.month}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-5 mt-4 pt-4" style={{ borderTop: "1px solid var(--hairline)" }}>
            {[
              { label: "Money in", bg: "var(--ink)" },
              { label: "Money out", bg: "var(--surface-strong)" },
            ].map((l) => (
              <span key={l.label} className="flex items-center gap-2">
                <span style={{ width: 12, height: 12, borderRadius: 4, background: l.bg, display: "inline-block" }} />
                <span style={{ fontSize: "var(--text-body-sm)", color: "var(--muted)" }}>{l.label}</span>
              </span>
            ))}
          </div>
        </Card>

        <SectionTitle className="mt-8 mb-3">Where it went</SectionTitle>
        <Card>
          <div className="space-y-4">
            {CATEGORIES.map((cat) => {
              const pct = Math.round((cat.amount / totalCat) * 100);
              return (
                <div key={cat.name}>
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="flex items-center gap-3 min-w-0">
                      <Icon name={cat.icon} size={18} strokeWidth={1.9} className="shrink-0" />
                      <span className="truncate" style={{ fontSize: "var(--text-title-sm)" }}>{cat.name}</span>
                    </span>
                    <span className="tnum shrink-0" style={{ fontSize: "var(--text-title-sm)", fontWeight: 600 }}>{inrShort(cat.amount)}</span>
                  </div>
                  <Meter value={pct} tone="ink" />
                </div>
              );
            })}
          </div>
        </Card>

        <SectionHead title="Worth knowing" className="mt-8 mb-3" />
        <div className="space-y-2.5">
          {[
            "Dining is down 12% from last month.",
            "Subscriptions are up ₹400.",
            "You're on track to save ₹21,000 this month.",
          ].map((t) => (
            <p key={t} style={{ fontSize: "var(--text-body-md)", lineHeight: "var(--lh-body-md)", color: "var(--body)" }}>
              {t}
            </p>
          ))}
        </div>
      </ScreenBody>
    </Screen>
  );
}
