import { useState } from "react";
import { toast } from "sonner";
import { IconKey } from "./icons";
import EmptyState from "./EmptyState";
import { Screen, ScreenBody, ScreenHeader, SectionTitle, Row, Rule } from "./ui/primitives";

type Notif = {
  id: string;
  icon: IconKey;
  title: string;
  detail: string;
  time: string;
  section: "Today" | "Yesterday" | "Earlier";
  read: boolean;
};

const INITIAL: Notif[] = [
  { id: "n1", icon: "cash", title: "Money received", detail: "₹58,000 from Acme Payroll", time: "8:00 AM", section: "Today", read: false },
  { id: "n2", icon: "alert", title: "Shopping budget passed", detail: "₹12,400 of ₹10,000 used", time: "7:10 AM", section: "Today", read: false },
  { id: "n3", icon: "shield", title: "New login", detail: "Chrome on Windows · Mumbai", time: "Yesterday", section: "Yesterday", read: false },
  { id: "n4", icon: "send", title: "Payment sent", detail: "₹340 to Swiggy", time: "1:30 PM", section: "Yesterday", read: true },
  { id: "n5", icon: "file", title: "March statement ready", detail: "Available to download", time: "31 Mar", section: "Earlier", read: true },
];

export default function NotificationsScreen({ onBack }: { onBack?: () => void } = {}) {
  const [items, setItems] = useState<Notif[]>(INITIAL);
  const hasUnread = items.some((n) => !n.read);

  const sections = (["Today", "Yesterday", "Earlier"] as const)
    .map((s) => ({ section: s, items: items.filter((n) => n.section === s) }))
    .filter((g) => g.items.length > 0);

  return (
    <Screen>
      <ScreenHeader
        title="Notifications"
        onBack={onBack}
        trailing={
          hasUnread ? (
            <button
              onClick={() => {
                setItems((xs) => xs.map((n) => ({ ...n, read: true })));
                toast.success("All marked as read");
              }}
              className="shrink-0 underline active:opacity-60 transition-opacity"
              style={{ fontSize: "var(--text-link)", fontWeight: 500, color: "var(--ink)", minHeight: 44, paddingInline: 4 }}
            >
              Mark all read
            </button>
          ) : undefined
        }
      />

      <ScreenBody hasTabBar={false}>
        {items.length === 0 ? (
          <div className="mt-16">
            <EmptyState icon="bell" title="You're all caught up" subtitle="Alerts about your money and security show up here." />
          </div>
        ) : (
          sections.map((group, gi) => (
            <section key={group.section}>
              <SectionTitle className="mb-1">{group.section}</SectionTitle>
              {group.items.map((n, i) => (
                <Row
                  key={n.id}
                  icon={n.icon}
                  title={n.title}
                  subtitle={`${n.detail} · ${n.time}`}
                  last={i === group.items.length - 1}
                  onClick={() => {
                    setItems((xs) => xs.map((x) => (x.id === n.id ? { ...x, read: true } : x)));
                    toast(n.title);
                  }}
                  trailing={
                    !n.read ? (
                      <span
                        className="shrink-0"
                        aria-label="Unread"
                        style={{ width: 8, height: 8, borderRadius: 999, background: "var(--primary)" }}
                      />
                    ) : undefined
                  }
                />
              ))}
              {gi < sections.length - 1 && <Rule className="my-7" />}
            </section>
          ))
        )}
      </ScreenBody>
    </Screen>
  );
}
