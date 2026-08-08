import { ReactNode, useEffect } from "react";
import { Icon, IconKey } from "../icons";

/* ============================================================
   SAGE base layer — Revolut design system, adapted to a phone app.

   Rules that make it read as Revolut, not generated:
     · true-black canvas; cards lift only by luminance (#16181A)
     · NO shadows, NO gradients — colour-blocking is the depth
     · primary CTA = white pill on black (the brightest pixel)
     · cobalt #494fdf is scarce — featured/brand stamp only, never a
       theme colour, never body text
     · Inter Tight display at tight negative tracking; Inter body
     · everything pill (buttons) or 20px (cards)
   ============================================================ */

export const STATUS_BAR = 44;
export const TAB_BAR = 84;

export const SHADOW_FLOAT = "none";

/* ---------- Money ---------- */

export const inr = (n: number, opts?: { paise?: boolean }) =>
  "₹" +
  Math.abs(n).toLocaleString("en-IN", {
    minimumFractionDigits: opts?.paise ? 2 : 0,
    maximumFractionDigits: opts?.paise ? 2 : 0,
  });

export const inrShort = (n: number) => {
  const a = Math.abs(n);
  if (a >= 1e7) return "₹" + (a / 1e7).toFixed(a % 1e7 === 0 ? 0 : 1) + "Cr";
  if (a >= 1e5) return "₹" + (a / 1e5).toFixed(a % 1e5 === 0 ? 0 : 1) + "L";
  if (a >= 1000) return "₹" + (a / 1000).toFixed(a % 1000 === 0 ? 0 : 1) + "k";
  return "₹" + a.toLocaleString("en-IN");
};

/* ---------- Frame ---------- */

export function Screen({ children, tabBar }: { children: ReactNode; tabBar?: ReactNode }) {
  return (
    <div className="relative size-full overflow-hidden flex flex-col" style={{ background: "var(--canvas)" }}>
      <div style={{ height: STATUS_BAR }} className="shrink-0" />
      {children}
      {tabBar}
    </div>
  );
}

/** Circular icon button on a dark elevated plate. */
export function IconButtonCircle({
  icon,
  onClick,
  label,
  plate = true,
  size = 32,
}: {
  icon: IconKey;
  onClick?: () => void;
  label: string;
  plate?: boolean;
  size?: number;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="flex items-center justify-center shrink-0 active:scale-90 transition-transform"
      style={{
        width: 44,
        height: 44,
        borderRadius: "var(--rounded-full)",
        background: plate ? "var(--surface-strong)" : "transparent",
        color: "var(--ink)",
      }}
    >
      <Icon name={icon} size={size >= 40 ? 20 : 19} strokeWidth={2} />
    </button>
  );
}

export function ScreenHeader({
  title,
  onBack,
  trailing,
  large,
  border,
}: {
  title?: string;
  onBack?: () => void;
  trailing?: ReactNode;
  large?: boolean;
  border?: boolean;
}) {
  return (
    <header
      className="shrink-0 flex items-center gap-3 px-5 pb-3 pt-1"
      style={border ? { borderBottom: "1px solid var(--hairline)" } : undefined}
    >
      {onBack && <IconButtonCircle icon="arrow-left" onClick={onBack} label="Back" />}
      {title !== undefined && (
        <div className="flex-1 min-w-0">
          {large ? <h1 className="truncate">{title}</h1> : <h4 className="truncate">{title}</h4>}
        </div>
      )}
      {title === undefined && <div className="flex-1" />}
      {trailing}
    </header>
  );
}

export function ScreenBody({
  children,
  hasTabBar = true,
  flush,
}: {
  children: ReactNode;
  hasTabBar?: boolean;
  flush?: boolean;
}) {
  return (
    <div
      className={`flex-1 min-h-0 overflow-y-auto scrollbar-hide ${flush ? "" : "px-5"}`}
      style={{ paddingBottom: hasTabBar ? TAB_BAR + 24 : 28 }}
    >
      {children}
    </div>
  );
}

/* ---------- Type helpers ---------- */

export function SectionTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h4 className={className} style={{ fontSize: "var(--text-display-sm)", lineHeight: "var(--lh-display-sm)", letterSpacing: "var(--ls-display-sm)", fontWeight: 600 }}>
      {children}
    </h4>
  );
}

export function SectionHead({
  title,
  actionLabel,
  onAction,
  className = "",
}: {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}) {
  return (
    <div className={`flex items-baseline justify-between gap-3 ${className}`}>
      <SectionTitle>{title}</SectionTitle>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="shrink-0 active:opacity-60 transition-opacity"
          style={{ fontSize: "var(--text-body-sm)", fontWeight: 600, color: "var(--primary-bright)" }}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

/** Stat columns on the elevated card — divided by hairlines. */
export function StatColumns({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div
      className="flex items-stretch"
      style={{ background: "var(--surface-elevated)", borderRadius: "var(--rounded-lg)", padding: "4px 0" }}
    >
      {items.map((s, i) => (
        <div key={s.label} className="flex-1 min-w-0 flex">
          {i > 0 && <span style={{ width: 1, background: "var(--hairline)", margin: "10px 0" }} />}
          <div className="flex-1 min-w-0 text-center px-1 py-3">
            <p className="tnum truncate" style={{ fontSize: "var(--text-title-md)", lineHeight: 1.2, fontWeight: 600, color: "var(--ink)" }}>
              {s.value}
            </p>
            <p className="truncate" style={{ fontSize: "var(--text-caption-sm)", lineHeight: 1.3, fontWeight: 500, color: "var(--muted)", marginTop: 3, letterSpacing: "0.24px" }}>
              {s.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Feature/recency badge — cobalt stamp. */
export function NewTag({ children = "NEW" }: { children?: ReactNode }) {
  return (
    <span
      className="inline-flex items-center"
      style={{
        background: "var(--primary)",
        color: "var(--on-primary)",
        borderRadius: "var(--rounded-full)",
        padding: "4px 10px",
        fontSize: "var(--text-uppercase-tag)",
        lineHeight: "var(--lh-uppercase-tag)",
        letterSpacing: "var(--ls-uppercase-tag)",
        fontWeight: 600,
        textTransform: "uppercase",
      }}
    >
      {children}
    </span>
  );
}

/** Hero balance — the one loud moment. Inter Tight, huge, tight tracking,
    flat white on black. No gradient, no card — Revolut lets the number own
    the canvas. */
export function StatDisplay({
  value,
  label,
  caption,
  ornaments, // accepted for back-compat, unused
}: {
  value: string;
  label: string;
  caption?: ReactNode;
  ornaments?: boolean;
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <p style={{ fontSize: "var(--text-body-md)", lineHeight: 1.3, color: "var(--muted)", letterSpacing: "0.24px" }}>
        {label}
      </p>
      <span
        className="tnum"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "var(--text-rating-display)",
          lineHeight: "var(--lh-rating-display)",
          letterSpacing: "var(--ls-rating-display)",
          fontWeight: 600,
          color: "var(--ink)",
          marginTop: 10,
        }}
      >
        {value}
      </span>
      {caption && (
        <p style={{ fontSize: "var(--text-body-sm)", lineHeight: "var(--lh-body-sm)", color: "var(--muted)", marginTop: 12 }}>
          {caption}
        </p>
      )}
    </div>
  );
}

/* ---------- Buttons ---------- */

type Variant = "primary" | "secondary" | "tertiary" | "danger" | "featured";

export function Button({
  children,
  onClick,
  variant = "primary",
  icon,
  full = true,
  disabled,
  size = "md",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: Variant;
  icon?: IconKey;
  full?: boolean;
  disabled?: boolean;
  size?: "md" | "sm";
}) {
  const base: Record<Variant, React.CSSProperties> = {
    /* the brand's primary: white pill, black label */
    primary: { background: "var(--ink)", color: "var(--canvas)", border: "1px solid transparent" },
    secondary: { background: "transparent", color: "var(--ink)", border: "1px solid var(--border-strong)" },
    tertiary: { background: "transparent", color: "var(--primary-bright)", border: "1px solid transparent" },
    danger: { background: "transparent", color: "var(--error)", border: "1px solid color-mix(in srgb, var(--error) 45%, transparent)" },
    featured: { background: "var(--primary)", color: "var(--on-primary)", border: "1px solid transparent" },
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${full ? "w-full" : ""} inline-flex items-center justify-center gap-2 transition-transform active:scale-[0.98]`}
      style={{
        minHeight: size === "md" ? 52 : 44,
        padding: size === "md" ? "0 28px" : "0 18px",
        borderRadius: "var(--rounded-full)",
        fontSize: size === "md" ? "var(--text-button-md)" : "var(--text-button-sm)",
        lineHeight: 1.2,
        letterSpacing: "0.24px",
        fontWeight: 600,
        cursor: disabled ? "not-allowed" : "pointer",
        ...base[variant],
        ...(disabled ? { background: "var(--surface-strong)", color: "var(--muted-soft)", border: "1px solid transparent" } : {}),
      }}
    >
      {icon && <Icon name={icon} size={18} strokeWidth={2} />}
      {children}
    </button>
  );
}

/** Pill chip / soft CTA. */
export function PillButton({
  children,
  onClick,
  tone = "primary",
  icon,
}: {
  children: ReactNode;
  onClick?: () => void;
  tone?: "primary" | "outline";
  icon?: IconKey;
}) {
  const primary = tone === "primary";
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 shrink-0 active:scale-95 transition-transform"
      style={{
        padding: "10px 20px",
        borderRadius: "var(--rounded-full)",
        fontSize: "var(--text-button-sm)",
        lineHeight: 1.2,
        fontWeight: 600,
        letterSpacing: "0.24px",
        background: primary ? "var(--ink)" : "transparent",
        color: primary ? "var(--canvas)" : "var(--ink)",
        border: primary ? "1px solid transparent" : "1px solid var(--border-strong)",
      }}
    >
      {icon && <Icon name={icon} size={16} strokeWidth={2} />}
      {children}
    </button>
  );
}

/* ---------- Card ----------
   Elevated surface, no border, no shadow. Depth via luminance. */

export function Card({
  children,
  onClick,
  padded = true,
  float, // legacy no-op
  className = "",
  ariaLabel,
}: {
  children: ReactNode;
  onClick?: () => void;
  padded?: boolean;
  float?: boolean;
  className?: string;
  ariaLabel?: string;
}) {
  const style: React.CSSProperties = {
    borderRadius: "var(--rounded-lg)",
    background: "var(--surface-elevated)",
    padding: padded ? "var(--space-xl)" : undefined,
  };

  if (!onClick) return <div className={className} style={style}>{children}</div>;
  return (
    <button
      onClick={onClick}
      aria-label={ariaLabel}
      className={`w-full text-left active:scale-[0.99] transition-transform ${className}`}
      style={style}
    >
      {children}
    </button>
  );
}

/* ---------- Rows ----------
   Grouped inside an elevated card; hairline dividers between. */

export function Row({
  icon,
  iconPlate,
  title,
  subtitle,
  value,
  valueTone = "ink",
  trailing,
  onClick,
  last,
  avatar,
}: {
  icon?: IconKey;
  iconPlate?: boolean;
  title: string;
  subtitle?: string;
  value?: string;
  valueTone?: "ink" | "credit" | "muted";
  trailing?: ReactNode;
  onClick?: () => void;
  last?: boolean;
  avatar?: ReactNode;
}) {
  const colors = { ink: "var(--ink)", credit: "var(--credit)", muted: "var(--muted)" };

  const inner = (
    <>
      {avatar}
      {!avatar && icon && (
        <span
          className="flex items-center justify-center shrink-0"
          style={{
            width: 44,
            height: 44,
            borderRadius: "var(--rounded-full)",
            background: iconPlate === false ? "transparent" : "var(--surface-strong)",
            color: "var(--ink)",
          }}
        >
          <Icon name={icon} size={19} strokeWidth={1.9} />
        </span>
      )}
      <span className="flex-1 min-w-0 text-left">
        <span
          className="block truncate"
          style={{ fontSize: "var(--text-title-sm)", lineHeight: "var(--lh-title-sm)", fontWeight: 500, color: "var(--ink)", letterSpacing: "0.16px" }}
        >
          {title}
        </span>
        {subtitle && (
          <span
            className="block truncate"
            style={{ fontSize: "var(--text-body-sm)", lineHeight: "var(--lh-body-sm)", color: "var(--muted)", marginTop: 1 }}
          >
            {subtitle}
          </span>
        )}
      </span>
      {value && (
        <span
          className="tnum shrink-0"
          style={{ fontSize: "var(--text-title-sm)", lineHeight: "var(--lh-title-sm)", fontWeight: 600, color: colors[valueTone] }}
        >
          {value}
        </span>
      )}
      {trailing}
    </>
  );

  const cls = "w-full flex items-center gap-3.5 px-4";
  const style: React.CSSProperties = {
    minHeight: 64,
    paddingBlock: 12,
    boxShadow: last ? "none" : "inset 0 -1px 0 var(--hairline-soft)",
  };

  if (!onClick) return <div className={cls} style={style}>{inner}</div>;
  return (
    <button onClick={onClick} className={`${cls} active:opacity-60 transition-opacity`} style={style}>
      {inner}
    </button>
  );
}

/** Groups Rows into one elevated card (iOS-inset equivalent). */
export function InsetGroup({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden ${className}`} style={{ borderRadius: "var(--rounded-lg)", background: "var(--surface-elevated)" }}>
      {children}
    </div>
  );
}

/** Hairline rule. */
export function Rule({ soft, className = "" }: { soft?: boolean; className?: string }) {
  return <div className={className} style={{ height: 1, background: soft ? "var(--hairline-soft)" : "var(--hairline)" }} />;
}

/* ---------- Search pill + orb ---------- */

export function SearchPill({
  segments,
  onOrb,
  onSegment,
}: {
  segments: { label: string; value: string }[];
  onOrb?: () => void;
  onSegment?: (i: number) => void;
}) {
  return (
    <div
      className="flex items-center"
      style={{ background: "var(--surface-elevated)", borderRadius: "var(--rounded-full)", height: 60, paddingLeft: 8, paddingRight: 6 }}
    >
      {segments.map((s, i) => (
        <div key={s.label} className="flex items-center min-w-0 flex-1">
          {i > 0 && <span style={{ width: 1, height: 26, background: "var(--hairline)" }} />}
          <button
            onClick={() => onSegment?.(i)}
            className="flex-1 min-w-0 text-left active:opacity-60 transition-opacity"
            style={{ paddingInline: 16, paddingBlock: 8 }}
          >
            <span className="block" style={{ fontSize: "var(--text-caption-sm)", lineHeight: 1.2, fontWeight: 500, color: "var(--muted)" }}>
              {s.label}
            </span>
            <span className="block truncate" style={{ fontSize: "var(--text-body-sm)", lineHeight: 1.3, color: "var(--ink)", fontWeight: 500 }}>
              {s.value}
            </span>
          </button>
        </div>
      ))}
      <SearchOrb onClick={onOrb} />
    </div>
  );
}

/** Primary CTA orb — white circle, black glyph. */
export function SearchOrb({ onClick, icon = "search" as IconKey }: { onClick?: () => void; icon?: IconKey }) {
  return (
    <button
      onClick={onClick}
      aria-label="Search"
      className="flex items-center justify-center shrink-0 active:scale-95 transition-transform"
      style={{ width: 46, height: 46, borderRadius: "var(--rounded-full)", background: "var(--ink)", color: "var(--canvas)" }}
    >
      <Icon name={icon} size={20} strokeWidth={2.4} />
    </button>
  );
}

/* ---------- Badges & tags ---------- */

/** White pill on dark — pops off the canvas. */
export function FloatBadge({ children, icon }: { children: ReactNode; icon?: IconKey }) {
  return (
    <span
      className="inline-flex items-center gap-1.5"
      style={{
        background: "var(--canvas-light)",
        color: "#000",
        borderRadius: "var(--rounded-full)",
        padding: "6px 11px",
        fontSize: "var(--text-badge)",
        lineHeight: "var(--lh-badge)",
        fontWeight: 600,
      }}
    >
      {icon && <Icon name={icon} size={13} strokeWidth={2.4} />}
      {children}
    </span>
  );
}

/** Filled tinted pill. */
export function Tag({ children, tone = "ink" }: { children: ReactNode; tone?: "ink" | "credit" | "error" | "primary" }) {
  const map = {
    ink: { bg: "var(--surface-strong)", fg: "var(--ink)" },
    credit: { bg: "color-mix(in srgb, var(--credit) 18%, transparent)", fg: "var(--credit)" },
    error: { bg: "color-mix(in srgb, var(--error) 18%, transparent)", fg: "var(--error)" },
    primary: { bg: "var(--primary)", fg: "var(--on-primary)" },
  }[tone];
  return (
    <span
      className="inline-flex items-center gap-1 shrink-0"
      style={{
        background: map.bg,
        color: map.fg,
        borderRadius: "var(--rounded-full)",
        padding: "4px 12px",
        fontSize: "var(--text-body-sm)",
        lineHeight: "var(--lh-body-sm)",
        fontWeight: 600,
      }}
    >
      {children}
    </span>
  );
}

/* ---------- Meter ---------- */

export function Meter({ value, tone = "ink" }: { value: number; tone?: "ink" | "primary" | "error" | "credit" }) {
  const fill = { ink: "var(--ink)", primary: "var(--primary)", error: "var(--error)", credit: "var(--credit)" }[tone];
  return (
    <div
      style={{ height: 6, borderRadius: 999, background: "var(--surface-strong)", overflow: "hidden" }}
      role="progressbar"
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="h-full transition-[width] duration-500 ease-out" style={{ width: `${Math.max(0, Math.min(100, value))}%`, background: fill, borderRadius: 999 }} />
    </div>
  );
}

/* ---------- Avatar ---------- */

export function Avatar({ initials, size = 40 }: { initials: string; size?: number }) {
  return (
    <span
      className="flex items-center justify-center shrink-0"
      style={{
        width: size,
        height: size,
        borderRadius: "var(--rounded-full)",
        background: "var(--surface-strong)",
        color: "var(--ink)",
        fontSize: size >= 56 ? "var(--text-display-sm)" : "var(--text-body-sm)",
        fontWeight: 600,
      }}
    >
      {initials}
    </span>
  );
}

/* ---------- Sheet ---------- */

export function Sheet({
  open,
  onClose,
  title,
  description,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="absolute inset-0 z-50 flex flex-col justify-end">
      <button aria-label="Close" onClick={onClose} className="absolute inset-0 animate-[fadeIn_160ms_ease-out]" style={{ background: "var(--scrim)" }} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative animate-[sheetUp_240ms_cubic-bezier(0.32,0.72,0,1)]"
        style={{
          background: "var(--surface-elevated)",
          borderTopLeftRadius: "var(--rounded-xl)",
          borderTopRightRadius: "var(--rounded-xl)",
          maxHeight: "88%",
          overflowY: "auto",
        }}
      >
        <div className="flex justify-center pt-2.5 pb-1">
          <span style={{ width: 36, height: 5, borderRadius: 999, background: "var(--border-strong)" }} />
        </div>
        <div className="px-5 pt-2 pb-6">
          <h4 className="mb-1">{title}</h4>
          {description && <p style={{ fontSize: "var(--text-body-md)", color: "var(--muted)", marginBottom: 20, marginTop: 6 }}>{description}</p>}
          {!description && <div style={{ height: 14 }} />}
          {children}
        </div>
      </div>
    </div>
  );
}

/* ---------- Field ---------- */

export function Field({
  label,
  value,
  onChange,
  placeholder,
  numeric,
  prefix,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  numeric?: boolean;
  prefix?: string;
}) {
  return (
    <label className="block">
      <span className="block" style={{ fontSize: "var(--text-body-sm)", color: "var(--muted)", marginBottom: 8, fontWeight: 500 }}>
        {label}
      </span>
      <span
        className="flex items-center gap-1"
        style={{ background: "var(--surface-strong)", borderRadius: "var(--rounded-md)", minHeight: 56, paddingInline: 16 }}
      >
        {prefix && <span className="tnum" style={{ fontSize: "var(--text-display-sm)", color: "var(--ink)", fontWeight: 600 }}>{prefix}</span>}
        <input
          value={value}
          onChange={(e) => onChange(numeric ? e.target.value.replace(/[^\d.]/g, "") : e.target.value)}
          placeholder={placeholder}
          inputMode={numeric ? "decimal" : undefined}
          className={`flex-1 min-w-0 bg-transparent border-none outline-none ${numeric ? "tnum" : ""}`}
          style={{ fontSize: "var(--text-display-sm)", color: "var(--ink)", minHeight: 54, fontWeight: numeric ? 600 : 400 }}
        />
      </span>
    </label>
  );
}

/* ---------- Product tabs (kept for back-compat) ---------- */

export function ProductTabs<T extends string>({
  tabs,
  value,
  onChange,
}: {
  tabs: { value: T; label: string; icon: IconKey }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex items-end justify-center gap-7" role="tablist">
      {tabs.map((t) => {
        const active = t.value === value;
        return (
          <button
            key={t.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(t.value)}
            className="flex flex-col items-center gap-1 pb-2 transition-opacity"
            style={{ borderBottom: active ? "2px solid var(--ink)" : "2px solid transparent", color: active ? "var(--ink)" : "var(--muted)" }}
          >
            <Icon name={t.icon} size={24} strokeWidth={active ? 2.2 : 1.7} />
            <span style={{ fontSize: "var(--text-body-sm)", lineHeight: 1.2, fontWeight: active ? 600 : 500 }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ---------- Segmented (pill rail) ---------- */

export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div role="tablist" className="flex gap-1 p-1" style={{ background: "var(--surface-elevated)", borderRadius: "var(--rounded-full)" }}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(o.value)}
            className="flex-1 transition-all active:scale-[0.97]"
            style={{
              minHeight: 36,
              borderRadius: "var(--rounded-full)",
              fontSize: "var(--text-button-sm)",
              fontWeight: 600,
              letterSpacing: "0.24px",
              background: active ? "var(--ink)" : "transparent",
              color: active ? "var(--canvas)" : "var(--muted)",
            }}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/* ---------- Toggle ---------- */

export function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className="relative shrink-0 transition-colors"
      style={{ width: 51, height: 31, borderRadius: "var(--rounded-full)", background: on ? "var(--primary)" : "var(--switch-background)" }}
    >
      <span
        className="absolute rounded-full transition-all"
        style={{ width: 27, height: 27, top: 2, left: on ? 22 : 2, background: "#fff", boxShadow: "0 1px 3px rgba(0,0,0,0.4)" }}
      />
    </button>
  );
}
