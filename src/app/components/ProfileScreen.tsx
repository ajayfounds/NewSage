import { useState } from "react";
import { toast } from "sonner";
import { Icon } from "./icons";
import BottomTabBar, { TabKey } from "./BottomTabBar";
import { Screen, ScreenBody, SectionTitle, Row, InsetGroup, Button, Toggle, Avatar, Card, Tag, Sheet } from "./ui/primitives";

type Props = { onNavigate?: (tab: TabKey | "security" | "cards" | "accounts") => void; onSignOut?: () => void };

const Chevron = () => <Icon name="chevron-right" size={18} strokeWidth={2} />;

export default function ProfileScreen({ onNavigate, onSignOut }: Props = {}) {
  const [appLock, setAppLock] = useState(false);
  const [confirmOut, setConfirmOut] = useState(false);

  return (
    <Screen tabBar={<BottomTabBar active="profile" onNavigate={(k) => onNavigate?.(k)} onScan={() => toast("Scan & Pay")} />}>
      <div className="shrink-0 px-6 pb-4 pt-1">
        <h1>Profile</h1>
      </div>

      <ScreenBody>
        {/* Host-card pattern: the only bordered card on this screen. */}
        <Card>
          <div className="flex items-center gap-4">
            <Avatar initials="PS" size={56} />
            <div className="flex-1 min-w-0">
              <p style={{ fontSize: "var(--text-display-sm)", lineHeight: 1.2, fontWeight: 600 }} className="truncate">
                Priya Sharma
              </p>
              <p
                className="truncate"
                style={{ fontSize: "var(--text-body-sm)", lineHeight: "var(--lh-body-sm)", color: "var(--muted)", marginTop: 2 }}
              >
                p••••@gmail.com
              </p>
            </div>
          </div>
          <div className="mt-4">
            <Tag tone="credit">Verified</Tag>
          </div>
        </Card>

        <SectionTitle className="mt-8 mb-3">Money</SectionTitle>
        <InsetGroup>
          <Row icon="accounts" title="Accounts" subtitle="3 linked" onClick={() => onNavigate?.("accounts")} trailing={<Chevron />} />
          <Row icon="card" title="Cards" subtitle="2 active" onClick={() => onNavigate?.("cards")} trailing={<Chevron />} />
          <Row icon="profile" title="Personal details" onClick={() => toast("Personal details")} trailing={<Chevron />} last />
        </InsetGroup>

        <SectionTitle className="mt-8 mb-3">Security</SectionTitle>
        <InsetGroup>
          <Row icon="shield" title="Security & privacy" onClick={() => onNavigate?.("security")} trailing={<Chevron />} />
          <Row
            icon="lock"
            title="App lock"
            subtitle="Require Face ID to open"
            trailing={<Toggle on={appLock} onChange={(v) => { setAppLock(v); toast.success(v ? "App lock on" : "App lock off"); }} label="App lock" />}
          />
          <Row icon="monitor" title="Login activity" onClick={() => toast("Login activity")} trailing={<Chevron />} last />
        </InsetGroup>

        <SectionTitle className="mt-8 mb-3">Preferences</SectionTitle>
        <InsetGroup>
          <Row icon="bell" title="Notifications" onClick={() => toast("Notifications")} trailing={<Chevron />} />
          <Row icon="globe" title="Language" value="English" valueTone="muted" onClick={() => toast("Language")} />
          <Row icon="palette" title="Appearance" value="Light" valueTone="muted" onClick={() => toast("Appearance")} last />
        </InsetGroup>

        <SectionTitle className="mt-8 mb-3">Support</SectionTitle>
        <InsetGroup>
          <Row icon="help" title="Help centre" onClick={() => toast("Help centre")} trailing={<Chevron />} />
          <Row icon="mail" title="Contact us" onClick={() => toast("Contact us")} trailing={<Chevron />} />
          <Row icon="file" title="Terms & privacy" onClick={() => toast("Terms & privacy")} trailing={<Chevron />} last />
        </InsetGroup>

        <div className="mt-8">
          <Button variant="secondary" icon="logout" onClick={() => setConfirmOut(true)}>
            Log out
          </Button>
        </div>

        {/* Legal band — muted caption-sm, exactly as the footer spec. */}
        <p className="text-center mt-6" style={{ fontSize: "var(--text-caption-sm)", lineHeight: "var(--lh-caption-sm)", color: "var(--muted)" }}>
          © 2026 SAGE · v1.0.0
        </p>
      </ScreenBody>

      <Sheet
        open={confirmOut}
        onClose={() => setConfirmOut(false)}
        title="Log out"
        description="You'll need your PIN or Face ID to sign back in."
      >
        <Button variant="danger" onClick={() => { setConfirmOut(false); onSignOut?.(); }}>
          Log out
        </Button>
        <div className="mt-3">
          <Button variant="tertiary" onClick={() => setConfirmOut(false)}>Stay signed in</Button>
        </div>
      </Sheet>
    </Screen>
  );
}
