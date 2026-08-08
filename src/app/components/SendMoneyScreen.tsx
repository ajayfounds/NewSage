import { useState } from "react";
import { toast } from "sonner";
import { Icon } from "./icons";
import SuccessScreen from "./SuccessScreen";
import type { TransactionDetail } from "./TransactionDetailScreen";
import { Screen, ScreenBody, ScreenHeader, Button, PillButton, Avatar, Card, Row, Rule, SectionTitle, Field, inr } from "./ui/primitives";

type Payee = { id: string; name: string; initials: string; handle: string };

const SAVED_PAYEES: Payee[] = [
  { id: "p2", name: "Rajesh Kumar", initials: "RK", handle: "rajesh@okaxis" },
  { id: "p3", name: "Anita Verma", initials: "AV", handle: "•••• 7834" },
  { id: "p4", name: "Mom", initials: "M", handle: "9876•••••@ybl" },
];

const QUICK = [500, 1000, 2000, 5000];
const SOURCE = { label: "HDFC Savings •••• 4921", balance: 241860 };

type Step = "payee" | "amount" | "review" | "auth" | "success";

export default function SendMoneyScreen({
  onBack,
  onViewReceipt,
}: {
  onBack: () => void;
  onViewReceipt?: (tx: TransactionDetail) => void;
}) {
  const [step, setStep] = useState<Step>("payee");
  const [payee, setPayee] = useState<Payee | null>(null);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [pin, setPin] = useState("");
  const [usePin, setUsePin] = useState(false);

  const amt = parseFloat(amount) || 0;
  const reference = `TXN${Math.random().toString(36).slice(2, 11).toUpperCase()}`;

  const toReview = () => {
    if (amt <= 0) return toast.error("Enter an amount");
    if (amt > SOURCE.balance) return toast.error("Not enough balance");
    setStep("review");
  };

  const authorize = () => {
    if (usePin && pin.length !== 6) return toast.error("Enter your 6-digit PIN");
    setTimeout(() => setStep("success"), 600);
  };

  if (step === "success") {
    return (
      <SuccessScreen
        title="Money sent"
        subtitle={`to ${payee?.name}`}
        amount={amt}
        referenceId={reference}
        onDone={onBack}
        secondaryLabel="View receipt"
        onSecondary={() =>
          onViewReceipt?.({
            id: reference,
            merchant: payee?.name ?? "—",
            icon: "send",
            amount: amt,
            type: "debit",
            status: "completed",
            category: "Transfer",
            sourceAccount: "HDFC Savings",
            sourceMask: "4921",
            dateTime: new Date().toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true }),
            reference,
            method: "UPI",
          })
        }
      />
    );
  }

  if (step === "auth") {
    return (
      <Screen>
        <ScreenHeader onBack={() => setStep("review")} />
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <span
            className="flex items-center justify-center mb-6"
            style={{ width: 72, height: 72, borderRadius: "var(--rounded-full)", background: "var(--surface-strong)" }}
          >
            <Icon name={usePin ? "lock" : "fingerprint"} size={30} strokeWidth={1.7} />
          </span>

          <h2 className="mb-2">Confirm it&rsquo;s you</h2>
          <p className="mb-8" style={{ color: "var(--body)" }}>
            Authorise {inr(amt)} to {payee?.name}
          </p>

          {usePin ? (
            <div className="w-full">
              <input
                type="password"
                inputMode="numeric"
                maxLength={6}
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                placeholder="······"
                aria-label="6-digit PIN"
                className="w-full text-center tnum outline-none transition-[border-color]"
                style={{
                  border: "1px solid var(--hairline)",
                  borderRadius: "var(--rounded-sm)",
                  minHeight: 56,
                  fontSize: "var(--text-display-lg)",
                  letterSpacing: "0.5em",
                  textIndent: "0.5em",
                }}
              />
              <div className="mt-4">
                <Button onClick={authorize}>Confirm</Button>
              </div>
              <div className="mt-3">
                <Button variant="tertiary" onClick={() => { setUsePin(false); setPin(""); }}>Use Face ID instead</Button>
              </div>
            </div>
          ) : (
            <div className="w-full">
              <Button icon="fingerprint" onClick={authorize}>Use Face ID</Button>
              <div className="mt-3">
                <Button variant="tertiary" onClick={() => setUsePin(true)}>Use PIN instead</Button>
              </div>
            </div>
          )}

          <p className="flex items-center gap-2 mt-10" style={{ fontSize: "var(--text-body-sm)", color: "var(--muted)" }}>
            <Icon name="lock" size={14} strokeWidth={2} />
            Secured by SAGE
          </p>
        </div>
      </Screen>
    );
  }

  if (step === "review") {
    return (
      <Screen>
        <ScreenHeader title="Review" onBack={() => setStep("amount")} />
        <ScreenBody hasTabBar={false}>
          {/* Reservation-card pattern: price on top, breakdown beneath. */}
          <Card>
            <div className="flex items-center gap-3 pb-4" style={{ borderBottom: "1px solid var(--hairline)" }}>
              <Avatar initials={payee?.initials ?? ""} size={48} />
              <div className="min-w-0">
                <p style={{ fontSize: "var(--text-title-md)", fontWeight: 600 }} className="truncate">
                  {payee?.name}
                </p>
                <p style={{ fontSize: "var(--text-body-sm)", color: "var(--muted)" }} className="truncate">
                  {payee?.handle}
                </p>
              </div>
            </div>

            <div className="pt-4 space-y-3">
              {[
                { k: "Amount", v: inr(amt) },
                { k: "From", v: SOURCE.label },
                { k: "Fee", v: "Free" },
                { k: "Arrives", v: "Instantly" },
                ...(note ? [{ k: "Note", v: note }] : []),
              ].map((r) => (
                <div key={r.k} className="flex items-baseline justify-between gap-4">
                  <span style={{ fontSize: "var(--text-body-md)", color: "var(--body)" }}>{r.k}</span>
                  <span
                    className="text-right truncate tnum"
                    style={{ fontSize: "var(--text-body-md)", fontWeight: 500 }}
                  >
                    {r.v}
                  </span>
                </div>
              ))}

              <div className="pt-3" style={{ borderTop: "1px solid var(--hairline)" }}>
                <div className="flex items-baseline justify-between gap-4">
                  <span style={{ fontSize: "var(--text-title-md)", fontWeight: 600 }}>Total</span>
                  <span className="tnum" style={{ fontSize: "var(--text-display-sm)", fontWeight: 700 }}>
                    {inr(amt)}
                  </span>
                </div>
              </div>
            </div>
          </Card>

          <p className="mt-5" style={{ fontSize: "var(--text-body-sm)", lineHeight: "var(--lh-body-sm)", color: "var(--muted)" }}>
            Transfers can&rsquo;t be reversed. Check the name and handle before you send.
          </p>
        </ScreenBody>

        <div className="shrink-0 px-6 pb-6 pt-3" style={{ borderTop: "1px solid var(--hairline)" }}>
          <Button onClick={() => setStep("auth")}>Confirm and send</Button>
        </div>
      </Screen>
    );
  }

  if (step === "amount") {
    return (
      <Screen>
        <ScreenHeader title="Amount" onBack={() => setStep("payee")} />
        <ScreenBody hasTabBar={false}>
          <Row
            avatar={<Avatar initials={payee?.initials ?? ""} size={40} />}
            title={payee?.name ?? ""}
            subtitle={payee?.handle}
            trailing={
              <button
                onClick={() => setStep("payee")}
                className="shrink-0 underline"
                style={{ fontSize: "var(--text-link)", fontWeight: 500, minHeight: 44 }}
              >
                Change
              </button>
            }
            last
          />

          <div className="flex items-center justify-center gap-1 mt-10">
            <span className="tnum" style={{ fontSize: 34, fontWeight: 500, color: "var(--muted)" }}>
              ₹
            </span>
            <input
              value={amount}
              onChange={(e) => {
                const v = e.target.value.replace(/[^\d.]/g, "");
                if (v.split(".").length <= 2) setAmount(v);
              }}
              inputMode="decimal"
              placeholder="0"
              aria-label="Amount"
              autoFocus
              className="tnum bg-transparent border-none outline-none text-center"
              style={{
                fontSize: "var(--text-rating-display)",
                lineHeight: "var(--lh-rating-display)",
                letterSpacing: "var(--ls-rating-display)",
                fontWeight: 700,
                width: `${Math.max(1, amount.length || 1)}ch`,
                maxWidth: "100%",
              }}
            />
          </div>

          <p className="text-center mt-3" style={{ fontSize: "var(--text-body-sm)", color: "var(--muted)" }}>
            {SOURCE.label} · {inr(SOURCE.balance)} available
          </p>

          <div className="flex gap-2 justify-center flex-wrap mt-6">
            {QUICK.map((q) => (
              <PillButton key={q} tone="outline" onClick={() => setAmount(String(q))}>
                {q >= 1000 ? `₹${q / 1000}k` : `₹${q}`}
              </PillButton>
            ))}
          </div>

          <Rule className="my-7" />

          <Field label="Note (optional)" value={note} onChange={setNote} placeholder="Dinner, rent, etc." />
        </ScreenBody>

        <div className="shrink-0 px-6 pb-6 pt-3" style={{ borderTop: "1px solid var(--hairline)" }}>
          <Button onClick={toReview} disabled={amt <= 0}>
            Review
          </Button>
        </div>
      </Screen>
    );
  }

  return (
    <Screen>
      <ScreenHeader title="Send money" onBack={onBack} />
      <ScreenBody hasTabBar={false}>
        <Card onClick={() => toast("Scan a UPI QR")} ariaLabel="Scan a QR code">
          <div className="flex items-center gap-4">
            <span
              className="flex items-center justify-center shrink-0"
              style={{ width: 48, height: 48, borderRadius: "var(--rounded-full)", background: "var(--primary)", color: "var(--on-primary)" }}
            >
              <Icon name="qr" size={22} strokeWidth={2} />
            </span>
            <span className="flex-1 min-w-0">
              <span className="block" style={{ fontSize: "var(--text-title-md)", fontWeight: 600 }}>
                Scan a QR code
              </span>
              <span className="block" style={{ fontSize: "var(--text-body-sm)", color: "var(--muted)" }}>
                Pay any UPI merchant
              </span>
            </span>
            <Icon name="chevron-right" size={18} strokeWidth={2} />
          </div>
        </Card>

        <Rule className="my-7" />

        <SectionTitle className="mb-1">Recent</SectionTitle>
        {SAVED_PAYEES.map((p, i) => (
          <Row
            key={p.id}
            avatar={<Avatar initials={p.initials} size={40} />}
            title={p.name}
            subtitle={p.handle}
            onClick={() => { setPayee(p); setStep("amount"); }}
            trailing={<Icon name="chevron-right" size={18} strokeWidth={2} />}
            last={i === SAVED_PAYEES.length - 1}
          />
        ))}

        <Rule className="my-7" />

        <Button variant="secondary" icon="plus" onClick={() => toast("Add a new payee")}>
          New payee
        </Button>
      </ScreenBody>
    </Screen>
  );
}
