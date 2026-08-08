import { useMemo } from "react";
import { toast } from "sonner";
import { IconKey } from "./icons";
import BottomTabBar, { TabKey } from "./BottomTabBar";
import { Screen, ScreenBody, ScreenHeader, StatDisplay, SectionTitle, Row, Rule, Button, inr } from "./ui/primitives";

export type AccountKind = "savings" | "salary" | "wallet";

export type Account = {
  id: string;
  name: string;
  kind: AccountKind;
  institution: string;
  type: string;
  mask: string;
  ifsc: string;
  holder: string;
  balance: number;
};

export const ACCOUNTS: Account[] = [
  { id: "a1", name: "HDFC Savings", kind: "savings", institution: "HDFC Bank", type: "Savings", mask: "4921", ifsc: "HDFC0001234", holder: "Priya Sharma", balance: 241860 },
  { id: "a2", name: "ICICI Salary", kind: "salary", institution: "ICICI Bank", type: "Salary", mask: "7330", ifsc: "ICIC0005678", holder: "Priya Sharma", balance: 57460 },
  { id: "a3", name: "Cash Wallet", kind: "wallet", institution: "Sage Wallet", type: "Wallet", mask: "0000", ifsc: "—", holder: "Priya Sharma", balance: 19100 },
];

const KIND_ICON: Record<AccountKind, IconKey> = { savings: "accounts", salary: "cash", wallet: "wallet" };

type Props = {
  onNavigate?: (tab: TabKey) => void;
  onOpenAccount?: (id: string) => void;
  onBack?: () => void;
};

export default function AccountsListScreen({ onNavigate, onOpenAccount, onBack }: Props = {}) {
  const total = useMemo(() => ACCOUNTS.reduce((s, a) => s + a.balance, 0), []);

  return (
    <Screen tabBar={<BottomTabBar active="home" onNavigate={(k) => onNavigate?.(k)} onScan={() => toast("Scan & Pay")} />}>
      <ScreenHeader title="Accounts" onBack={onBack} />

      <ScreenBody>
        <div className="pt-4 pb-7">
          <StatDisplay
            value={inr(total)}
            label="Total balance"
            ornaments={false}
            caption={`Across ${ACCOUNTS.length} accounts`}
          />
        </div>

        <Rule className="mb-1" />

        {ACCOUNTS.map((a, i) => (
          <Row
            key={a.id}
            icon={KIND_ICON[a.kind]}
            title={a.name}
            subtitle={`${a.institution} · •••• ${a.mask}`}
            value={inr(a.balance)}
            onClick={() => onOpenAccount?.(a.id)}
            last={i === ACCOUNTS.length - 1}
          />
        ))}

        <Rule className="my-7" />

        <SectionTitle className="mb-3">Add another</SectionTitle>
        <p className="mb-4" style={{ fontSize: "var(--text-body-md)", lineHeight: "var(--lh-body-md)", color: "var(--body)" }}>
          Link a bank account to see its balance and transactions alongside the rest of your money.
        </p>
        <Button variant="secondary" icon="plus" onClick={() => toast("Link a new account")}>
          Link account
        </Button>
      </ScreenBody>
    </Screen>
  );
}
