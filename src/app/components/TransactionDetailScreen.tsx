import { toast } from "sonner";
import { Icon, IconKey } from "./icons";
import { Screen, ScreenBody, ScreenHeader, StatDisplay, SectionTitle, Row, Rule, Button, Tag, IconButtonCircle, inr } from "./ui/primitives";

export type TxStatus = "completed" | "pending" | "declined";

export type TransactionDetail = {
  id: string;
  merchant: string;
  icon: IconKey;
  amount: number;
  type: "debit" | "credit";
  status: TxStatus;
  category: string;
  sourceAccount: string;
  sourceMask: string;
  dateTime: string;
  reference: string;
  method: string;
};

const STATUS: Record<TxStatus, { label: string; tone: "credit" | "ink" | "error" }> = {
  completed: { label: "Completed", tone: "credit" },
  pending: { label: "Pending", tone: "ink" },
  declined: { label: "Declined", tone: "error" },
};

export default function TransactionDetailScreen({ tx, onBack }: { tx: TransactionDetail; onBack: () => void }) {
  const s = STATUS[tx.status];
  const credit = tx.type === "credit";

  return (
    <Screen>
      <ScreenHeader
        title={tx.merchant}
        onBack={onBack}
        trailing={<IconButtonCircle icon="receipt" label="Share receipt" onClick={() => toast("Receipt shared")} />}
      />

      <ScreenBody hasTabBar={false}>
        <div className="pt-4 pb-6">
          <StatDisplay
            value={`${credit ? "+" : "−"}${inr(tx.amount)}`}
            label={tx.category}
            ornaments={false}
            caption={tx.dateTime}
          />
          <div className="flex justify-center mt-4">
            <Tag tone={s.tone}>{s.label}</Tag>
          </div>
        </div>

        <Rule className="mb-1" />

        <SectionTitle className="mb-1">Details</SectionTitle>
        <Row title="Paid from" value={`${tx.sourceAccount} •••• ${tx.sourceMask}`} valueTone="muted" />
        <Row title="Method" value={tx.method} valueTone="muted" />
        <Row
          title="Reference"
          value={tx.reference}
          valueTone="muted"
          trailing={
            <IconButtonCircle
              icon="copy"
              label="Copy reference"
              plate={false}
              onClick={() => {
                navigator.clipboard?.writeText(tx.reference).catch(() => {});
                toast.success("Reference copied");
              }}
            />
          }
          last
        />

        <Rule className="my-7" />

        <p className="flex items-center gap-2 mb-5" style={{ fontSize: "var(--text-body-sm)", color: "var(--muted)" }}>
          <Icon name="lock" size={14} strokeWidth={2} />
          Secured by SAGE
        </p>

        <Button variant="tertiary" onClick={() => toast("Report submitted")}>
          Report a problem
        </Button>
      </ScreenBody>
    </Screen>
  );
}
