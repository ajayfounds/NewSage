import { toast } from "sonner";
import { Icon } from "./icons";
import { Screen, Button, PillButton, inr } from "./ui/primitives";

type Props = {
  title: string;
  subtitle?: string;
  amount?: number;
  referenceId?: string;
  onDone: () => void;
  onSecondary?: () => void;
  secondaryLabel?: string;
};

export default function SuccessScreen({
  title,
  subtitle,
  amount,
  referenceId,
  onDone,
  onSecondary,
  secondaryLabel = "View receipt",
}: Props) {
  return (
    <Screen>
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <span
          className="flex items-center justify-center mb-7"
          style={{
            width: 72,
            height: 72,
            borderRadius: "var(--rounded-full)",
            background: "var(--primary)",
            color: "var(--on-primary)",
            animation: "riseIn 320ms cubic-bezier(0.32,0.72,0,1)",
          }}
        >
          <Icon name="check" size={32} strokeWidth={2.6} />
        </span>

        {amount !== undefined && (
          <p
            className="tnum"
            style={{
              fontSize: "var(--text-rating-display)",
              lineHeight: "var(--lh-rating-display)",
              letterSpacing: "var(--ls-rating-display)",
              fontWeight: 700,
            }}
          >
            {inr(amount)}
          </p>
        )}

        <h2 style={{ marginTop: 8 }}>{title}</h2>

        {subtitle && (
          <p style={{ color: "var(--body)", marginTop: 4 }}>{subtitle}</p>
        )}

        {referenceId && (
          <div className="mt-6">
            <PillButton
              tone="outline"
              icon="copy"
              onClick={() => {
                navigator.clipboard?.writeText(referenceId).catch(() => {});
                toast.success("Reference copied");
              }}
            >
              {referenceId}
            </PillButton>
          </div>
        )}
      </div>

      <div className="shrink-0 px-6 pb-6 space-y-3">
        <Button onClick={onDone}>Done</Button>
        {onSecondary && (
          <Button variant="secondary" onClick={onSecondary}>
            {secondaryLabel}
          </Button>
        )}
      </div>
    </Screen>
  );
}
