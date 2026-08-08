import { Icon, IconKey } from "./icons";
import { Button } from "./ui/primitives";

type Props = {
  icon: IconKey;
  title: string;
  subtitle: string;
  actionLabel?: string;
  onAction?: () => void;
};

export default function EmptyState({ icon, title, subtitle, actionLabel, onAction }: Props) {
  return (
    <div className="flex flex-col items-center justify-center text-center px-2 py-10">
      <span
        className="flex items-center justify-center mb-6"
        style={{ width: 64, height: 64, borderRadius: "var(--rounded-full)", background: "var(--surface-strong)" }}
      >
        <Icon name={icon} size={26} strokeWidth={1.7} />
      </span>

      <h4 className="mb-2">{title}</h4>

      <p className="max-w-[300px]" style={{ color: "var(--body)" }}>
        {subtitle}
      </p>

      {actionLabel && onAction && (
        <div className="mt-6 w-full max-w-[240px]">
          <Button onClick={onAction}>{actionLabel}</Button>
        </div>
      )}
    </div>
  );
}
