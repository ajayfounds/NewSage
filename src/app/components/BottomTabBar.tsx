import { Icon, IconKey } from "./icons";
import { TAB_BAR } from "./ui/primitives";

/* Revolut nav on the dark canvas: true-black bar, hairline top, icon over
   an 11px caption, white on active / muted on rest. The centre slot is the
   Scan-&-Pay action — a white pill (the primary CTA colour), the brightest
   pixel in the bar. No cobalt here; cobalt stays the featured stamp. */

export type TabKey = "home" | "activity" | "insights" | "profile";

const LEFT: { key: TabKey; icon: IconKey; label: string }[] = [
  { key: "home", icon: "home", label: "Home" },
  { key: "activity", icon: "receipt", label: "Activity" },
];

const RIGHT: { key: TabKey; icon: IconKey; label: string }[] = [
  { key: "insights", icon: "insights", label: "Insights" },
  { key: "profile", icon: "profile", label: "Profile" },
];

export default function BottomTabBar({
  active,
  onNavigate,
  onScan,
}: {
  active?: TabKey;
  onNavigate: (key: TabKey) => void;
  onScan?: () => void;
}) {
  const Tab = ({ t }: { t: { key: TabKey; icon: IconKey; label: string } }) => {
    const isActive = t.key === active;
    return (
      <button
        onClick={() => onNavigate(t.key)}
        className="flex-1 flex flex-col items-center justify-center gap-1 active:opacity-50 transition-opacity"
        style={{ minHeight: 50, color: isActive ? "var(--ink)" : "var(--muted-soft)" }}
        aria-current={isActive ? "page" : undefined}
      >
        <Icon name={t.icon} size={24} strokeWidth={isActive ? 2.3 : 1.9} />
        <span style={{ fontSize: "var(--text-nav-link)", lineHeight: 1.1, fontWeight: isActive ? 600 : 500, letterSpacing: "0.24px" }}>
          {t.label}
        </span>
      </button>
    );
  };

  return (
    <nav
      className="absolute left-0 right-0 bottom-0"
      style={{ height: TAB_BAR, background: "var(--canvas)", borderTop: "1px solid var(--hairline)", paddingBottom: 18 }}
      aria-label="Primary"
    >
      <div className="flex h-full items-start pt-2.5">
        {LEFT.map((t) => (
          <Tab key={t.key} t={t} />
        ))}

        <div className="shrink-0 w-[84px] flex flex-col items-center gap-1" style={{ marginTop: -22 }}>
          <button
            onClick={onScan}
            aria-label="Scan and pay"
            className="flex items-center justify-center active:scale-95 transition-transform"
            style={{
              width: 58,
              height: 58,
              borderRadius: "var(--rounded-full)",
              background: "var(--ink)",
              color: "var(--canvas)",
              border: "4px solid var(--canvas)",
            }}
          >
            <Icon name="scan" size={24} strokeWidth={2.3} />
          </button>
          <span style={{ fontSize: "var(--text-nav-link)", lineHeight: 1.1, fontWeight: 600, color: "var(--ink)", letterSpacing: "0.24px" }}>
            Pay
          </span>
        </div>

        {RIGHT.map((t) => (
          <Tab key={t.key} t={t} />
        ))}
      </div>
    </nav>
  );
}
