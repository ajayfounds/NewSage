import { useState } from "react";
import { toast } from "sonner";
import { Icon, IconKey } from "./icons";
import BottomTabBar, { TabKey } from "./BottomTabBar";
import { Screen, ScreenBody, ScreenHeader, StatDisplay, SectionTitle, Rule, Button, Tag, inr } from "./ui/primitives";

type Mood = "Stressed" | "Okay" | "Good" | "Guilty";

const MOODS: { key: Mood; icon: IconKey }[] = [
  { key: "Stressed", icon: "frown" },
  { key: "Okay", icon: "meh" },
  { key: "Good", icon: "smile" },
  { key: "Guilty", icon: "annoyed" },
];

type Props = { onNavigate?: (tab: TabKey) => void; onBack?: () => void };

export default function PulseScreen({ onNavigate, onBack }: Props = {}) {
  const [week] = useState(14);
  const [mood, setMood] = useState<Mood | null>(null);
  const [reflection, setReflection] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const spend = 4820;
  const lastWeek = 4200;
  const delta = spend - lastWeek;

  const complete = () => {
    if (!mood) return toast.error("Pick how the week felt");
    setSubmitted(true);
    toast.success("Check-in saved");
  };

  return (
    <Screen tabBar={<BottomTabBar active="insights" onNavigate={(k) => onNavigate?.(k)} onScan={() => toast("Scan & Pay")} />}>
      <ScreenHeader title={`Week ${week}`} onBack={onBack} />

      <ScreenBody>
        <div className="pt-4 pb-7">
          <StatDisplay
            value={inr(spend)}
            label="Spent this week"
            ornaments={false}
            caption={`${delta > 0 ? "More" : "Less"} than last week's ${inr(lastWeek)}`}
          />
          <div className="flex justify-center mt-4">
            <Tag tone={delta > 0 ? "ink" : "credit"}>
              {delta > 0 ? "+" : "−"}
              {inr(Math.abs(delta))}
            </Tag>
          </div>
        </div>

        <Rule className="mb-7" />

        <SectionTitle className="mb-4">How did money feel?</SectionTitle>
        <div className="grid grid-cols-4 gap-2">
          {MOODS.map((m) => {
            const active = mood === m.key;
            return (
              <button
                key={m.key}
                onClick={() => setMood(m.key)}
                aria-pressed={active}
                className="flex flex-col items-center justify-center gap-2 transition-colors"
                style={{
                  minHeight: 86,
                  borderRadius: "var(--rounded-md)",
                  border: `1px solid ${active ? "var(--ink)" : "var(--hairline)"}`,
                  background: active ? "var(--ink)" : "var(--canvas)",
                  color: active ? "var(--canvas)" : "var(--ink)",
                }}
              >
                <Icon name={m.icon} size={22} strokeWidth={1.8} />
                <span style={{ fontSize: "var(--text-body-sm)", lineHeight: 1.2, fontWeight: active ? 600 : 500 }}>
                  {m.key}
                </span>
              </button>
            );
          })}
        </div>

        <Rule className="my-7" />

        <SectionTitle className="mb-3">Anything you second-guessed?</SectionTitle>
        <textarea
          value={reflection}
          onChange={(e) => setReflection(e.target.value)}
          rows={4}
          placeholder="Optional. Only you can see this."
          className="w-full resize-none outline-none transition-[border-color] p-4"
          style={{
            border: "1px solid var(--hairline)",
            borderRadius: "var(--rounded-sm)",
            fontSize: "var(--text-body-md)",
            lineHeight: "var(--lh-body-md)",
          }}
        />

        <Rule className="my-7" />

        <SectionTitle className="mb-3">A pattern we noticed</SectionTitle>
        <p style={{ fontSize: "var(--text-body-md)", lineHeight: "var(--lh-body-md)", color: "var(--body)" }}>
          Food spend rises on weeks you log &ldquo;Stressed.&rdquo; Prepping on Sunday could save around ₹1,200 a month.
        </p>

        <div className="mt-7">
          {submitted ? (
            <p
              className="flex items-center justify-center gap-2"
              style={{ minHeight: 48, color: "var(--credit)", fontSize: "var(--text-body-md)", fontWeight: 600 }}
            >
              <Icon name="check" size={19} strokeWidth={2.4} />
              Week {week} saved
            </p>
          ) : (
            <Button onClick={complete}>Save check-in</Button>
          )}
        </div>

        <p className="flex items-center justify-center gap-2 mt-4" style={{ fontSize: "var(--text-body-sm)", color: "var(--muted)" }}>
          <Icon name="lock" size={14} strokeWidth={2} />
          Private to you · never shared
        </p>
      </ScreenBody>
    </Screen>
  );
}
