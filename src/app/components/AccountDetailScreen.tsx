import { useMemo } from "react";
import { toast } from "sonner";
import { IconKey } from "./icons";
import { ACCOUNTS, Account } from "./AccountsListScreen";
import BottomTabBar, { TabKey } from "./BottomTabBar";
import type { TransactionDetail } from "./TransactionDetailScreen";
import { Screen, ScreenBody, ScreenHeader, StatDisplay, SectionTitle, Row, Rule, Button, Tag, IconButtonCircle, inr } from "./ui/primitives";

type Tx = {
  id: string;
  merchant: string;
  icon: IconKey;
  category: string;
  date: string;
  amount: number;
  type: "debit" | "credit";
  declined?: boolean;
};

const SAMPLE_TX: Tx[] = [
  { id: "d1", merchant: "Salary Credit", icon: "wallet", category: "Income", date: "1 Apr", amount: 58000, type: "credit" },
  { id: "d2", merchant: "Swiggy", icon: "coffee", category: "Food", date: "Today", amount: 340, type: "debit" },
  { id: "d3", merchant: "Metro Recharge", icon: "train", category: "Transport", date: "Yesterday", amount: 200, type: "debit" },
  { id: "d4", merchant: "Amazon", icon: "package", category: "Shopping", date: "30 Mar", amount: 1849, type: "debit" },
  { id: "d5", merchant: "Netflix", icon: "film", category: "Subscription", date: "29 Mar", amount: 649, type: "debit", declined: true },
];

type Props = {
  accountId: string;
  onBack?: () => void;
  onNavigate?: (tab: TabKey) => void;
  onOpenTransaction?: (tx: TransactionDetail) => void;
  onSend?: () => void;
};

export default function AccountDetailScreen({ accountId, onBack, onNavigate, onOpenTransaction, onSend }: Props) {
  const account = useMemo<Account | undefined>(() => ACCOUNTS.find((a) => a.id === accountId), [accountId]);

  if (!account) {
    return (
      <Screen>
        <div className="flex-1 flex flex-col items-center justify-center px-6 gap-4">
          <h2>Account not found</h2>
          <Button onClick={onBack} full={false}>Go back</Button>
        </div>
      </Screen>
    );
  }

  return (
    <Screen tabBar={<BottomTabBar active="home" onNavigate={(k) => onNavigate?.(k)} onScan={() => toast("Scan & Pay")} />}>
      <ScreenHeader
        title={account.name}
        onBack={onBack}
        trailing={
          <IconButtonCircle
            icon="copy"
            label="Copy account number"
            onClick={() => {
              navigator.clipboard?.writeText(`XXXXXXXX${account.mask}`).catch(() => {});
              toast.success("Account number copied");
            }}
          />
        }
      />

      <ScreenBody>
        <div className="pt-4 pb-7">
          <StatDisplay
            value={inr(account.balance)}
            label="Available balance"
            ornaments={false}
            caption={`${account.type} · •••• ${account.mask}`}
          />
          <div className="flex justify-center mt-4">
            <Tag tone="primary">Verified</Tag>
          </div>
        </div>

        <Button icon="send" onClick={() => onSend?.()}>
          Send from this account
        </Button>

        <Rule className="my-7" />

        <SectionTitle className="mb-1">Account details</SectionTitle>
        <Row title="Bank" value={account.institution} valueTone="muted" />
        <Row title="IFSC" value={account.ifsc} valueTone="muted" />
        <Row title="Account holder" value={account.holder} valueTone="muted" last />

        <Rule className="my-7" />

        <SectionTitle className="mb-1">Recent</SectionTitle>
        {SAMPLE_TX.map((t, i) => (
          <Row
            key={t.id}
            icon={t.icon}
            title={t.merchant}
            subtitle={`${t.declined ? "Declined · " : ""}${t.category} · ${t.date}`}
            value={`${t.type === "credit" ? "+" : "−"}${inr(t.amount)}`}
            valueTone={t.declined ? "muted" : t.type === "credit" ? "credit" : "ink"}
            last={i === SAMPLE_TX.length - 1}
            onClick={() =>
              onOpenTransaction?.({
                id: t.id,
                merchant: t.merchant,
                icon: t.icon,
                amount: t.amount,
                type: t.type,
                status: t.declined ? "declined" : "completed",
                category: t.category,
                sourceAccount: account.name,
                sourceMask: account.mask,
                dateTime: `${t.date} 2025, 11:24 AM`,
                reference: "TXN8F2K9D4Q" + t.id.toUpperCase(),
                method: t.type === "credit" ? "Bank transfer" : "UPI / Card",
              })
            }
          />
        ))}
      </ScreenBody>
    </Screen>
  );
}
