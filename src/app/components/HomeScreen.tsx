import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Icon, IconKey } from "./icons";
import BottomTabBar, { TabKey } from "./BottomTabBar";
import type { TransactionDetail } from "./TransactionDetailScreen";
import {
  Screen,
  ScreenBody,
  StatDisplay,
  SectionHead,
  Row,
  Rule,
  Button,
  PillButton,
  Sheet,
  Field,
  Avatar,
  StatColumns,
  InsetGroup,
  IconButtonCircle,
  inr,
} from "./ui/primitives";

type Tx = { id: string; merchant: string; icon: IconKey; amount: number; date: string; type: "debit" | "credit" };

const INITIAL: Tx[] = [
  { id: "h1", merchant: "Swiggy", icon: "coffee", amount: 340, date: "Today · 1:30 PM", type: "debit" },
  { id: "h2", merchant: "Metro Recharge", icon: "train", amount: 200, date: "Yesterday", type: "debit" },
  { id: "h3", merchant: "Salary Credit", icon: "wallet", amount: 58000, date: "1 Apr", type: "credit" },
];

type NavTarget = TabKey | "notifications" | "accounts" | "cards" | "sendMoney" | "budgets" | "goals";

type Props = {
  onNavigate?: (tab: NavTarget) => void;
  onOpenTransaction?: (tx: TransactionDetail) => void;
};

export default function HomeScreen({ onNavigate, onOpenTransaction }: Props = {}) {
  const [income] = useState(58000);
  const [budget, setBudget] = useState(58000);
  const [txs] = useState<Tx[]>(INITIAL);
  const [budgetSheet, setBudgetSheet] = useState(false);
  const [draftBudget, setDraftBudget] = useState("");

  const spent = useMemo(() => txs.filter((t) => t.type === "debit").reduce((s, t) => s + t.amount, 0), [txs]);
  const safeToSpend = budget - spent;
  const daysLeft = 18;

  const openTx = (t: Tx) =>
    onOpenTransaction?.({
      id: t.id,
      merchant: t.merchant,
      icon: t.icon,
      amount: t.amount,
      type: t.type,
      status: "completed",
      category: t.type === "credit" ? "Income" : "Food & Dining",
      sourceAccount: "HDFC Savings",
      sourceMask: "4921",
      dateTime: "1 Apr 2025, 1:30 PM",
      reference: "TXN8F2K9D4Q" + t.id.toUpperCase(),
      method: t.type === "credit" ? "Bank transfer" : "UPI / Card",
    });

  const saveBudget = () => {
    const n = Number(draftBudget);
    if (!n || n <= 0) return toast.error("Enter a monthly budget");
    setBudget(n);
    setBudgetSheet(false);
    toast.success(`Budget set to ${inr(n)}`);
  };

  return (
    <Screen tabBar={<BottomTabBar active="home" onNavigate={(k) => onNavigate?.(k)} onScan={() => toast("Scan & Pay")} />}>
      {/* Top utilities — Airbnb keeps these light and flush to the edges. */}
      <header className="shrink-0 flex items-center gap-3 px-6 pb-2 pt-1">
        <Avatar initials="PS" size={40} />
        <div className="flex-1 min-w-0">
          <p style={{ fontSize: "var(--text-body-sm)", lineHeight: "var(--lh-body-sm)", color: "var(--muted)" }}>
            Good morning
          </p>
          <p
            className="truncate"
            style={{ fontSize: "var(--text-title-md)", lineHeight: "var(--lh-title-md)", fontWeight: 600 }}
          >
            Priya
          </p>
        </div>
        <div className="relative">
          <IconButtonCircle icon="bell" onClick={() => onNavigate?.("notifications")} label="Notifications, 3 unread" plate={false} />
          <span
            className="absolute pointer-events-none"
            style={{
              top: 8,
              right: 9,
              width: 8,
              height: 8,
              borderRadius: 999,
              background: "var(--primary)",
              border: "1.5px solid var(--canvas)",
            }}
          />
        </div>
      </header>

      <ScreenBody>
        {/* The one loud moment. Airbnb reserves 64px/700 for the rating —
            the peak trust signal. In a money app that is the balance.
            No card, no gradient, no shadow: just ink on white. */}
        <div className="pt-6 pb-6">
          <StatDisplay value={inr(safeToSpend)} label="Safe to spend" ornaments={false} />
        </div>

        {/* The stat-column row from Airbnb's rating card. It replaces a
            progress bar that rendered as a 0.9% sliver and read as a
            rendering fault, and it folds budget / spent / days-left into
            one scannable band instead of three floating sentences. */}
        <StatColumns
          items={[
            { value: inr(budget), label: "BUDGET" },
            { value: inr(spent), label: "SPENT" },
            { value: `${daysLeft}`, label: "DAYS LEFT" },
          ]}
        />

        <div className="flex justify-center mt-5">
          <PillButton tone="outline" icon="edit" onClick={() => { setDraftBudget(String(budget)); setBudgetSheet(true); }}>
            Edit budget
          </PillButton>
        </div>

        {/* One primary, one quiet. The blue appears exactly once here. */}
        <div className="flex gap-3 mt-7">
          <div className="flex-1">
            <Button icon="send" onClick={() => onNavigate?.("sendMoney")}>
              Send
            </Button>
          </div>
          <div className="flex-1">
            <Button variant="secondary" icon="request" onClick={() => toast("Request money")}>
              Request
            </Button>
          </div>
        </div>

        <Rule className="my-7" />

        <SectionHead title="Your money" className="mb-3" />
        <InsetGroup>
          <Row
            icon="accounts"
            title="All accounts"
            subtitle="HDFC · ICICI · Wallet"
            value={inr(318420)}
            onClick={() => onNavigate?.("accounts")}
          />
          <Row
            icon="card"
            title="Cards"
            subtitle="1 virtual · 1 physical"
            value="2 active"
            valueTone="muted"
            onClick={() => onNavigate?.("cards")}
            last
          />
        </InsetGroup>

        <Rule className="my-7" />

        <SectionHead title="Recent activity" actionLabel="Show all" onAction={() => onNavigate?.("activity")} className="mb-3" />
        <InsetGroup>
          {txs.map((t, i) => (
            <Row
              key={t.id}
              icon={t.icon}
              title={t.merchant}
              subtitle={t.date}
              value={`${t.type === "credit" ? "+" : "−"}${inr(t.amount)}`}
              valueTone={t.type === "credit" ? "credit" : "ink"}
              onClick={() => openTx(t)}
              last={i === txs.length - 1}
            />
          ))}
        </InsetGroup>

        <Rule className="my-7" />

        <div className="pb-2">
          <SectionHead title="Staying on track" className="mb-3" />
          <p style={{ fontSize: "var(--text-body-md)", lineHeight: "var(--lh-body-md)", color: "var(--body)" }}>
            You&rsquo;re spending slower than usual this month. At this pace you&rsquo;ll finish about{" "}
            <span style={{ fontWeight: 600, color: "var(--ink)" }}>{inr(22660)}</span> under budget.
          </p>
          <div className="mt-4">
            <PillButton tone="outline" onClick={() => onNavigate?.("budgets")}>
              See budgets
            </PillButton>
          </div>
        </div>
      </ScreenBody>

      <Sheet
        open={budgetSheet}
        onClose={() => setBudgetSheet(false)}
        title="Monthly budget"
        description="Safe to spend is what's left of this after the month's spending."
      >
        <Field label="Budget" value={draftBudget} onChange={setDraftBudget} numeric prefix="₹" placeholder="58,000" />
        <div className="mt-6">
          <Button onClick={saveBudget}>Save</Button>
        </div>
      </Sheet>
    </Screen>
  );
}
