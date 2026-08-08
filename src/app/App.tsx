import { useEffect, useState } from "react";
import { Toaster, toast } from "sonner";
import HomeScreen from "./components/HomeScreen";
import ActivityScreen from "./components/ActivityScreen";
import GoalsScreen from "./components/GoalsScreen";
import InsightsScreen from "./components/InsightsScreen";
import ProfileScreen from "./components/ProfileScreen";
import NotificationsScreen from "./components/NotificationsScreen";
import AccountsListScreen from "./components/AccountsListScreen";
import AccountDetailScreen from "./components/AccountDetailScreen";
import CardsScreen from "./components/CardsScreen";
import TransactionDetailScreen, { TransactionDetail } from "./components/TransactionDetailScreen";
import SendMoneyScreen from "./components/SendMoneyScreen";
import BudgetsScreen from "./components/BudgetsScreen";
import SecurityScreen from "./components/SecurityScreen";
import PulseScreen from "./components/PulseScreen";
import type { TabKey } from "./components/BottomTabBar";

type Screen =
  | "home" | "activity" | "goals" | "insights" | "profile"
  | "notifications" | "accounts" | "accountDetail" | "cards"
  | "transactionDetail" | "sendMoney" | "budgets" | "security" | "pulse";

const FRAME_HEIGHT = 852;
const FRAME_WIDTH = 393;

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [scale, setScale] = useState(1);
  const [activeAccountId, setActiveAccountId] = useState("a1");
  const [activeTx, setActiveTx] = useState<TransactionDetail | null>(null);
  const [txReturnTo, setTxReturnTo] = useState<Screen>("home");

  /* A single navigate() for everything. Tab keys and screen names share a
     namespace, so pushing a tab and pushing a detail screen are the same
     call — which is what let Goals and Activity fall out of reach before. */
  const navigate = (s: Screen | TabKey) => setScreen(s as Screen);
  const tabNavigate = (k: TabKey) => setScreen(k as Screen);

  const openTransaction = (tx: TransactionDetail, from: Screen) => {
    setActiveTx(tx);
    setTxReturnTo(from);
    setScreen("transactionDetail");
  };

  useEffect(() => {
    const compute = () =>
      setScale(Math.min(window.innerWidth / FRAME_WIDTH, window.innerHeight / FRAME_HEIGHT, 1));
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  const renderScreen = () => {
    switch (screen) {
      case "home":
        return <HomeScreen onNavigate={navigate} onOpenTransaction={(tx) => openTransaction(tx, "home")} />;
      case "activity":
        return <ActivityScreen onNavigate={tabNavigate} onOpenTransaction={(tx) => openTransaction(tx, "activity")} />;
      case "insights":
        return <InsightsScreen onNavigate={navigate} />;
      case "profile":
        return (
          <ProfileScreen
            onNavigate={navigate}
            onSignOut={() => {
              setScreen("home");
              toast("Signed out");
            }}
          />
        );
      case "goals":
        return <GoalsScreen onNavigate={tabNavigate} onBack={() => setScreen("insights")} />;
      case "budgets":
        return <BudgetsScreen onNavigate={tabNavigate} onBack={() => setScreen("insights")} />;
      case "pulse":
        return <PulseScreen onNavigate={tabNavigate} onBack={() => setScreen("insights")} />;
      case "notifications":
        return <NotificationsScreen onBack={() => setScreen("home")} />;
      case "accounts":
        return (
          <AccountsListScreen
            onNavigate={tabNavigate}
            onBack={() => setScreen("home")}
            onOpenAccount={(id) => {
              setActiveAccountId(id);
              setScreen("accountDetail");
            }}
          />
        );
      case "accountDetail":
        return (
          <AccountDetailScreen
            accountId={activeAccountId}
            onBack={() => setScreen("accounts")}
            onNavigate={tabNavigate}
            onSend={() => setScreen("sendMoney")}
            onOpenTransaction={(tx) => openTransaction(tx, "accountDetail")}
          />
        );
      case "cards":
        return <CardsScreen onNavigate={tabNavigate} onBack={() => setScreen("home")} />;
      case "transactionDetail":
        return activeTx ? <TransactionDetailScreen tx={activeTx} onBack={() => setScreen(txReturnTo)} /> : null;
      case "sendMoney":
        return <SendMoneyScreen onBack={() => setScreen("home")} onViewReceipt={(tx) => openTransaction(tx, "home")} />;
      case "security":
        return <SecurityScreen onBack={() => setScreen("profile")} />;
    }
  };

  return (
    <>
      <Toaster theme="dark" position="top-center" offset={56} toastOptions={{ style: { fontFamily: "var(--font-sans)" } }} />
      <div className="fixed inset-0 flex items-center justify-center overflow-hidden" style={{ background: "var(--surface-soft)" }}>
        <div
          className="relative shrink-0 overflow-hidden bg-canvas"
          style={{
            width: FRAME_WIDTH,
            height: FRAME_HEIGHT,
            transform: `scale(${scale})`,
            transformOrigin: "center center",
            border: "1px solid var(--hairline)",
          }}
        >
          {/* Keyed so each screen mounts fresh and animates in. */}
          <div key={screen} className="size-full" style={{ animation: "riseIn 220ms cubic-bezier(0.32,0.72,0,1)" }}>
            {renderScreen()}
          </div>
        </div>
      </div>
    </>
  );
}
