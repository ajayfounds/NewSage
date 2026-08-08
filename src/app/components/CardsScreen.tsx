import { useState } from "react";
import { toast } from "sonner";
import { Icon } from "./icons";
import BottomTabBar, { TabKey } from "./BottomTabBar";
import { Screen, ScreenBody, ScreenHeader, SectionTitle, Row, Rule, Button, Toggle, FloatBadge, NewTag, SHADOW_FLOAT } from "./ui/primitives";

type PayCard = {
  id: string;
  type: "Virtual" | "Physical";
  last4: string;
  network: "Visa" | "Mastercard";
  holder: string;
  expiry: string;
  face: "ink" | "light";
  isNew?: boolean;
};

const CARDS: PayCard[] = [
  { id: "c1", type: "Virtual", last4: "4921", network: "Visa", holder: "PRIYA SHARMA", expiry: "••/••", face: "ink", isNew: true },
  { id: "c2", type: "Physical", last4: "7834", network: "Mastercard", holder: "PRIYA SHARMA", expiry: "••/••", face: "light" },
];

const Chevron = () => <Icon name="chevron-right" size={18} strokeWidth={2} />;

export default function CardsScreen({ onNavigate, onBack }: { onNavigate?: (k: TabKey) => void; onBack?: () => void }) {
  const [active, setActive] = useState(0);
  const [frozen, setFrozen] = useState<Record<string, boolean>>({});
  const [online, setOnline] = useState(true);
  const [contactless, setContactless] = useState(true);

  const card = CARDS[active];
  const isFrozen = !!frozen[card.id];

  return (
    <Screen tabBar={<BottomTabBar active="home" onNavigate={(k) => onNavigate?.(k)} onScan={() => toast("Scan & Pay")} />}>
      <ScreenHeader title="Cards" onBack={onBack} />

      <ScreenBody flush>
        {/* Property-card pattern: swipeable, rounded.md clipping, a
            floating badge top-left and a circular control top-right. */}
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide px-6 pb-1">
          {CARDS.map((c, idx) => {
            const cFrozen = !!frozen[c.id];
            const dark = c.face === "ink";
            return (
              <button
                key={c.id}
                onClick={() => setActive(idx)}
                aria-label={`${c.type} card ending ${c.last4}`}
                className="shrink-0 snap-center text-left transition-opacity"
                style={{ width: 296, opacity: active === idx ? 1 : 0.5 }}
              >
                <div
                  className="relative overflow-hidden"
                  style={{
                    borderRadius: "var(--rounded-md)",
                    background: dark ? "var(--ink)" : "var(--surface-strong)",
                    border: dark ? "1px solid transparent" : "1px solid var(--hairline)",
                    height: 186,
                    padding: 20,
                  }}
                >
                  <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5">
                    <FloatBadge icon={c.type === "Virtual" ? "smartphone" : "card"}>{c.type}</FloatBadge>
                    {/* uppercase-tag, 8/700 with 0.32px tracking — the
                        spec's product-recency marker. */}
                    {c.isNew && <NewTag />}
                  </div>

                  <div className="absolute top-3 right-3 z-10">
                    <span
                      className="flex items-center justify-center"
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: "var(--rounded-full)",
                        background: "var(--canvas)",
                        color: cFrozen ? "var(--primary)" : "var(--ink)",
                        boxShadow: SHADOW_FLOAT,
                      }}
                    >
                      <Icon name={cFrozen ? "lock" : "snowflake"} size={15} strokeWidth={2.2} />
                    </span>
                  </div>

                  <div
                    className="h-full flex flex-col justify-end"
                    style={{ color: dark ? "#FFFFFF" : "var(--ink)", opacity: cFrozen ? 0.45 : 1 }}
                  >
                    <span
                      className="tnum"
                      style={{ fontSize: "var(--text-title-md)", letterSpacing: "0.14em", fontWeight: 500 }}
                    >
                      •••• {c.last4}
                    </span>
                    <div className="flex items-end justify-between mt-3">
                      <div>
                        {/* micro-label, 12/700 — the spec's card
                            amenity label treatment. */}
                        <span
                          className="block"
                          style={{
                            fontSize: "var(--text-micro-label)",
                            lineHeight: "var(--lh-micro-label)",
                            fontWeight: 700,
                            opacity: 0.62,
                          }}
                        >
                          CARDHOLDER
                        </span>
                        <span style={{ fontSize: "var(--text-body-sm)", fontWeight: 600, letterSpacing: "0.02em" }}>
                          {c.holder}
                        </span>
                      </div>
                      <span style={{ fontSize: "var(--text-body-sm)", fontWeight: 600 }}>{c.network}</span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {CARDS.length > 1 && (
          <div className="flex justify-center gap-1.5 mt-4">
            {CARDS.map((c, idx) => (
              <span
                key={c.id}
                className="rounded-full transition-all"
                style={{ height: 6, width: 6, background: idx === active ? "var(--ink)" : "var(--hairline)" }}
              />
            ))}
          </div>
        )}

        <div className="px-6 mt-7">
          <Button
            variant={isFrozen ? "primary" : "secondary"}
            icon="snowflake"
            onClick={() => {
              setFrozen((f) => ({ ...f, [card.id]: !isFrozen }));
              toast.success(isFrozen ? "Card unfrozen" : "Card frozen");
            }}
          >
            {isFrozen ? "Unfreeze card" : "Freeze card"}
          </Button>
          <p className="mt-3 text-center" style={{ fontSize: "var(--text-body-sm)", color: "var(--muted)" }}>
            {isFrozen ? "Payments are blocked right now" : "Instantly blocks all payments"}
          </p>

          <Rule className="my-7" />

          <SectionTitle className="mb-1">Controls</SectionTitle>
          <Row icon="eye" title="Card details" onClick={() => toast("Card details")} trailing={<Chevron />} />
          <Row icon="sliders" title="Spending limits" subtitle="₹50,000 per day" onClick={() => toast("Spending limits")} trailing={<Chevron />} />
          <Row
            icon="wallet"
            title="Online payments"
            trailing={<Toggle on={online} onChange={(v) => { setOnline(v); toast.success(v ? "Online payments on" : "Online payments off"); }} label="Online payments" />}
          />
          <Row
            icon="zap"
            title="Contactless"
            trailing={<Toggle on={contactless} onChange={(v) => { setContactless(v); toast.success(v ? "Contactless on" : "Contactless off"); }} label="Contactless" />}
            last
          />

          <Rule className="my-7" />

          <SectionTitle className="mb-1">Trouble</SectionTitle>
          <Row icon="card" title="Replace card" onClick={() => toast("Replace card")} trailing={<Chevron />} />
          <Row icon="alert" title="Report lost or stolen" onClick={() => toast("Report card")} trailing={<Chevron />} last />

          <Rule className="my-7" />

          <Button variant="secondary" icon="smartphone" onClick={() => toast("Add to wallet")}>
            Add to Apple / Google Pay
          </Button>

          <p className="mt-4 text-center" style={{ fontSize: "var(--text-body-sm)", color: "var(--muted)" }}>
            Card details are encrypted and never shared.
          </p>
        </div>
      </ScreenBody>
    </Screen>
  );
}
