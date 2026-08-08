import { useState } from "react";
import { toast } from "sonner";
import { Icon, IconKey } from "./icons";
import { Screen, ScreenBody, ScreenHeader, StatDisplay, SectionTitle, Row, InsetGroup, Button, Toggle, Tag, Sheet } from "./ui/primitives";

type Device = { id: string; name: string; location: string; lastActive: string; icon: IconKey; isCurrent: boolean };

const DEVICES: Device[] = [
  { id: "d1", name: "iPhone 15", location: "Mumbai", lastActive: "Just now", icon: "smartphone", isCurrent: true },
  { id: "d2", name: "Chrome on Windows", location: "Mumbai", lastActive: "2 hours ago", icon: "monitor", isCurrent: false },
  { id: "d3", name: "MacBook Pro", location: "Mumbai", lastActive: "Yesterday", icon: "laptop", isCurrent: false },
];

const Chevron = () => <Icon name="chevron-right" size={18} strokeWidth={2} />;

export default function SecurityScreen({ onBack }: { onBack?: () => void } = {}) {
  const [biometric, setBiometric] = useState(true);
  const [twoFactor, setTwoFactor] = useState(true);
  const [loginAlerts, setLoginAlerts] = useState(true);
  const [confirm, setConfirm] = useState(false);

  const score = [biometric, twoFactor, loginAlerts].filter(Boolean).length;

  return (
    <Screen>
      <ScreenHeader title="Security" onBack={onBack} />

      <ScreenBody hasTabBar={false}>
        {/* The laurel ornaments are Airbnb's badge of earned standing.
            A security score is the one place in this app where that
            reading is honest, so this is where they appear. */}
        <div className="pt-2 pb-4">
          <StatDisplay value={`${score}/3`} label="Protections on" caption="Reviewed today" />
        </div>

        <SectionTitle className="mt-4 mb-3">Sign-in</SectionTitle>
        <InsetGroup>
          <Row
            icon="fingerprint"
            title="Biometric login"
            trailing={<Toggle on={biometric} onChange={(v) => { setBiometric(v); toast.success(v ? "Biometric on" : "Biometric off"); }} label="Biometric login" />}
          />
          <Row
            icon="shield"
            title="Two-factor authentication"
            subtitle="Via authenticator app"
            trailing={<Toggle on={twoFactor} onChange={(v) => { setTwoFactor(v); toast.success(v ? "2FA on" : "2FA off"); }} label="Two-factor authentication" />}
          />
          <Row icon="lock" title="Change PIN" onClick={() => toast("Change PIN")} trailing={<Chevron />} last />
        </InsetGroup>

        <SectionTitle className="mt-8 mb-3">Devices</SectionTitle>
        <InsetGroup>
          {DEVICES.map((d, i) => (
            <Row
              key={d.id}
              icon={d.icon}
              title={d.name}
              subtitle={`${d.location} · ${d.lastActive}`}
              last={i === DEVICES.length - 1}
              trailing={
                d.isCurrent ? (
                  <Tag tone="primary">This device</Tag>
                ) : (
                  <button
                    onClick={() => toast(`${d.name} removed`)}
                    className="shrink-0 active:opacity-60 transition-opacity"
                    style={{ fontSize: "var(--text-body-sm)", color: "var(--primary-bright)", fontWeight: 600, minHeight: 44, paddingInline: 4 }}
                  >
                    Remove
                  </button>
                )
              }
            />
          ))}
        </InsetGroup>

        <SectionTitle className="mt-8 mb-3">Alerts &amp; privacy</SectionTitle>
        <InsetGroup>
          <Row
            icon="bell"
            title="Login alerts"
            trailing={<Toggle on={loginAlerts} onChange={(v) => { setLoginAlerts(v); toast.success(v ? "Login alerts on" : "Login alerts off"); }} label="Login alerts" />}
          />
          <Row icon="file" title="Data & privacy" onClick={() => toast("Data & privacy")} trailing={<Chevron />} last />
        </InsetGroup>

        <div className="mt-8">
          <Button variant="secondary" icon="logout" onClick={() => setConfirm(true)}>
            Sign out other devices
          </Button>
        </div>
      </ScreenBody>

      <Sheet
        open={confirm}
        onClose={() => setConfirm(false)}
        title="Sign out other devices"
        description="Anyone signed in elsewhere will need to log in again. This device stays signed in."
      >
        <Button variant="danger" onClick={() => { setConfirm(false); toast.success("Signed out of 2 devices"); }}>
          Sign out
        </Button>
        <div className="mt-3">
          <Button variant="tertiary" onClick={() => setConfirm(false)}>Cancel</Button>
        </div>
      </Sheet>
    </Screen>
  );
}
