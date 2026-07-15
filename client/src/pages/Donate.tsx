import { useMemo, useState } from "react";
import { Link } from "wouter";
import { Check, CreditCard, Globe2, Heart, Lock, Shield } from "lucide-react";
import { toast } from "sonner";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TopBanner from "@/components/TopBanner";

const CURRENCIES = [
  { code: "USD", symbol: "$", label: "US Dollar", rate: 1 },
  { code: "EUR", symbol: "€", label: "Euro", rate: 0.92 },
  { code: "GBP", symbol: "£", label: "British Pound", rate: 0.79 },
  { code: "CNY", symbol: "¥", label: "Chinese Yuan", rate: 7.25 },
  { code: "JPY", symbol: "¥", label: "Japanese Yen", rate: 156 },
  { code: "AUD", symbol: "A$", label: "Australian Dollar", rate: 1.52 },
  { code: "CAD", symbol: "C$", label: "Canadian Dollar", rate: 1.37 },
  { code: "INR", symbol: "₹", label: "Indian Rupee", rate: 83.5 },
  { code: "BRL", symbol: "R$", label: "Brazilian Real", rate: 5.1 },
  { code: "KRW", symbol: "₩", label: "Korean Won", rate: 1380 },
] as const;

const PRESETS_USD = [15, 30, 50, 100, 250, 500];

const IMPACTS = [
  { usd: 15, text: "feeds a rescued dog or cat for one week" },
  { usd: 30, text: "covers basic vaccines for one pet" },
  { usd: 50, text: "funds emergency medical triage" },
  { usd: 100, text: "sponsors a full rescue & foster placement" },
  { usd: 250, text: "pays for surgery for an injured animal" },
  { usd: 500, text: "supports a mobile clinic day in a remote area" },
];

const PAYMENT_METHODS = [
  { id: "card", label: "Credit / Debit Card", icon: CreditCard },
  { id: "paypal", label: "PayPal", icon: Globe2 },
  { id: "apple", label: "Apple Pay", icon: Heart },
  { id: "google", label: "Google Pay", icon: Shield },
] as const;

function convertFromUsd(usd: number, rate: number, code: string) {
  const local = usd * rate;
  if (code === "JPY" || code === "KRW" || code === "INR") {
    return Math.round(local);
  }
  return Math.round(local * 100) / 100;
}

function formatAmount(amount: number, currency: (typeof CURRENCIES)[number]) {
  if (currency.code === "JPY" || currency.code === "KRW") {
    return `${currency.symbol}${Math.round(amount).toLocaleString()}`;
  }
  return `${currency.symbol}${amount.toLocaleString(undefined, {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function Donate() {
  const [frequency, setFrequency] = useState<"once" | "monthly">("monthly");
  const [currencyCode, setCurrencyCode] = useState("USD");
  const [selectedUsd, setSelectedUsd] = useState<number | null>(50);
  const [customAmount, setCustomAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<(typeof PAYMENT_METHODS)[number]["id"]>("card");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [message, setMessage] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const currency = CURRENCIES.find((c) => c.code === currencyCode) ?? CURRENCIES[0];

  const amountLocal = useMemo(() => {
    if (customAmount.trim()) {
      const n = parseFloat(customAmount.replace(/,/g, ""));
      return Number.isFinite(n) && n > 0 ? n : 0;
    }
    if (selectedUsd != null) {
      return convertFromUsd(selectedUsd, currency.rate, currency.code);
    }
    return 0;
  }, [customAmount, selectedUsd, currency]);

  const amountUsd = useMemo(() => {
    if (customAmount.trim()) {
      const n = parseFloat(customAmount.replace(/,/g, ""));
      if (!Number.isFinite(n) || n <= 0) return 0;
      return n / currency.rate;
    }
    return selectedUsd ?? 0;
  }, [customAmount, selectedUsd, currency]);

  const impact = useMemo(() => {
    const sorted = [...IMPACTS].sort((a, b) => b.usd - a.usd);
    return sorted.find((i) => amountUsd >= i.usd) ?? IMPACTS[0];
  }, [amountUsd]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (amountLocal <= 0) {
      toast.error("Please choose or enter a donation amount.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setDone(true);
      toast.success("Thank you! Your gift helps pets worldwide.");
    }, 1200);
  };

  if (done) {
    return (
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#f7f5f1" }}>
        <TopBanner />
        <Header />
        <main className="flex-1 flex items-center justify-center px-4 py-16">
          <div
            className="max-w-lg w-full bg-white p-10 text-center shadow-sm"
            style={{ borderRadius: "12px" }}
          >
            <div
              className="w-16 h-16 mx-auto mb-5 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "#e8f5ef" }}
            >
              <Check size={32} style={{ color: "#0d6e5f" }} />
            </div>
            <h1
              className="text-2xl font-bold mb-3"
              style={{ fontFamily: "Fraunces, Georgia, serif", color: "#1a2e28" }}
            >
              Thank you for your gift
            </h1>
            <p className="text-sm mb-2" style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#555" }}>
              You pledged {" "}
              <strong>{formatAmount(amountLocal, currency)}</strong>
              {frequency === "monthly" ? " / month" : ""} via {paymentMethod}.
            </p>
            <p className="text-sm mb-8" style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#666" }}>
              A confirmation will be sent to <strong>{email}</strong>. This demo flow
              records the intent locally — connect Stripe or PayPal to process real payments.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/"
                className="inline-block px-6 py-2.5 text-sm font-bold uppercase tracking-wider text-white"
                style={{
                  backgroundColor: "#0d6e5f",
                  borderRadius: "8px",
                  fontFamily: "DM Sans, Arial, sans-serif",
                }}
              >
                Back to home
              </Link>
              <button
                type="button"
                onClick={() => setDone(false)}
                className="px-6 py-2.5 text-sm font-bold uppercase tracking-wider"
                style={{
                  border: "2px solid #0d6e5f",
                  color: "#0d6e5f",
                  borderRadius: "8px",
                  fontFamily: "DM Sans, Arial, sans-serif",
                }}
              >
                Give again
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#f7f5f1" }}>
      <TopBanner />
      <Header />
      <main className="flex-1">
        <section className="w-full py-10" style={{ backgroundColor: "#0f4c3a" }}>
          <div className="max-w-[1200px] mx-auto px-4 text-center text-white">
            <p
              className="text-xs font-bold uppercase tracking-widest mb-3 opacity-80"
              style={{ fontFamily: "DM Sans, Arial, sans-serif" }}
            >
              Global donations · 120+ countries
            </p>
            <h1
              className="text-3xl md:text-4xl font-bold mb-3"
              style={{ fontFamily: "Fraunces, Georgia, serif" }}
            >
              Give hope to animals in need
            </h1>
            <p
              className="max-w-2xl mx-auto text-white/85 text-sm md:text-base"
              style={{ fontFamily: "DM Sans, Arial, sans-serif" }}
            >
              Donate in your local currency. We accept gifts from supporters worldwide to fund
              rescue, medical care, and forever homes.
            </p>
          </div>
        </section>

        <div className="max-w-[1100px] mx-auto px-4 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-3 bg-white p-6 md:p-8 shadow-sm"
              style={{ borderRadius: "12px" }}
            >
              <div className="flex gap-2 mb-6 p-1" style={{ backgroundColor: "#f0ebe3", borderRadius: "10px" }}>
                {(
                  [
                    { id: "monthly" as const, label: "Monthly" },
                    { id: "once" as const, label: "One-time" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFrequency(opt.id)}
                    className="flex-1 py-2.5 text-sm font-bold transition-colors"
                    style={{
                      fontFamily: "DM Sans, Arial, sans-serif",
                      borderRadius: "8px",
                      backgroundColor: frequency === opt.id ? "#0d6e5f" : "transparent",
                      color: frequency === opt.id ? "#fff" : "#444",
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <label
                className="block mb-2 text-xs font-bold uppercase tracking-wider"
                style={{ color: "#666", fontFamily: "DM Sans, Arial, sans-serif" }}
              >
                Currency
              </label>
              <select
                value={currencyCode}
                onChange={(e) => {
                  setCurrencyCode(e.target.value);
                  setCustomAmount("");
                }}
                className="w-full mb-6 px-3 py-2.5 border border-gray-200 text-sm outline-none focus:border-emerald-700"
                style={{ borderRadius: "8px", fontFamily: "DM Sans, Arial, sans-serif" }}
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} — {c.label}
                  </option>
                ))}
              </select>

              <label
                className="block mb-2 text-xs font-bold uppercase tracking-wider"
                style={{ color: "#666", fontFamily: "DM Sans, Arial, sans-serif" }}
              >
                Select amount
              </label>
              <div className="grid grid-cols-3 gap-2 mb-3">
                {PRESETS_USD.map((usd) => {
                  const local = convertFromUsd(usd, currency.rate, currency.code);
                  const active = !customAmount && selectedUsd === usd;
                  return (
                    <button
                      key={usd}
                      type="button"
                      onClick={() => {
                        setSelectedUsd(usd);
                        setCustomAmount("");
                      }}
                      className="py-3 text-sm font-bold border transition-colors"
                      style={{
                        fontFamily: "DM Sans, Arial, sans-serif",
                        borderRadius: "8px",
                        borderColor: active ? "#0d6e5f" : "#e5e5e5",
                        backgroundColor: active ? "#e8f5ef" : "#fff",
                        color: active ? "#0d6e5f" : "#222",
                      }}
                    >
                      {formatAmount(local, currency)}
                    </button>
                  );
                })}
              </div>
              <div className="relative mb-6">
                <span
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold"
                  style={{ color: "#888" }}
                >
                  {currency.symbol}
                </span>
                <input
                  type="number"
                  min="1"
                  step="any"
                  placeholder="Other amount"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setSelectedUsd(null);
                  }}
                  className="w-full pl-8 pr-3 py-2.5 border border-gray-200 text-sm outline-none focus:border-emerald-700"
                  style={{ borderRadius: "8px", fontFamily: "DM Sans, Arial, sans-serif" }}
                />
              </div>

              <label
                className="block mb-2 text-xs font-bold uppercase tracking-wider"
                style={{ color: "#666", fontFamily: "DM Sans, Arial, sans-serif" }}
              >
                Payment method
              </label>
              <div className="grid grid-cols-2 gap-2 mb-6">
                {PAYMENT_METHODS.map((m) => {
                  const Icon = m.icon;
                  const active = paymentMethod === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id)}
                      className="flex items-center gap-2 px-3 py-3 text-left text-sm border transition-colors"
                      style={{
                        fontFamily: "DM Sans, Arial, sans-serif",
                        borderRadius: "8px",
                        borderColor: active ? "#0d6e5f" : "#e5e5e5",
                        backgroundColor: active ? "#e8f5ef" : "#fff",
                      }}
                    >
                      <Icon size={16} style={{ color: "#0d6e5f" }} />
                      <span className="font-medium" style={{ color: "#222" }}>
                        {m.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <div>
                  <label
                    className="block mb-1 text-xs font-bold"
                    style={{ color: "#666", fontFamily: "DM Sans, Arial, sans-serif" }}
                  >
                    Full name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Optional"
                    className="w-full px-3 py-2.5 border border-gray-200 text-sm outline-none focus:border-emerald-700"
                    style={{ borderRadius: "8px", fontFamily: "DM Sans, Arial, sans-serif" }}
                  />
                </div>
                <div>
                  <label
                    className="block mb-1 text-xs font-bold"
                    style={{ color: "#666", fontFamily: "DM Sans, Arial, sans-serif" }}
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3 py-2.5 border border-gray-200 text-sm outline-none focus:border-emerald-700"
                    style={{ borderRadius: "8px", fontFamily: "DM Sans, Arial, sans-serif" }}
                  />
                </div>
              </div>
              <div className="mb-3">
                <label
                  className="block mb-1 text-xs font-bold"
                  style={{ color: "#666", fontFamily: "DM Sans, Arial, sans-serif" }}
                >
                  Country / region
                </label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="Where are you donating from?"
                  className="w-full px-3 py-2.5 border border-gray-200 text-sm outline-none focus:border-emerald-700"
                  style={{ borderRadius: "8px", fontFamily: "DM Sans, Arial, sans-serif" }}
                />
              </div>
              <div className="mb-4">
                <label
                  className="block mb-1 text-xs font-bold"
                  style={{ color: "#666", fontFamily: "DM Sans, Arial, sans-serif" }}
                >
                  Message to the rescue team
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  placeholder="Optional note"
                  className="w-full px-3 py-2.5 border border-gray-200 text-sm outline-none focus:border-emerald-700 resize-none"
                  style={{ borderRadius: "8px", fontFamily: "DM Sans, Arial, sans-serif" }}
                />
              </div>
              <label
                className="flex items-center gap-2 mb-6 text-sm cursor-pointer"
                style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#444" }}
              >
                <input
                  type="checkbox"
                  checked={anonymous}
                  onChange={(e) => setAnonymous(e.target.checked)}
                  className="accent-emerald-700"
                />
                Make this gift anonymous
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 text-white font-bold text-sm uppercase tracking-wider transition-opacity disabled:opacity-60"
                style={{
                  fontFamily: "DM Sans, Arial, sans-serif",
                  backgroundColor: "#e85c00",
                  borderRadius: "8px",
                }}
              >
                {submitting
                  ? "Processing…"
                  : `Donate ${amountLocal > 0 ? formatAmount(amountLocal, currency) : ""}${frequency === "monthly" ? " / month" : ""}`}
              </button>

              <p
                className="mt-4 flex items-center justify-center gap-1.5 text-xs"
                style={{ color: "#888", fontFamily: "DM Sans, Arial, sans-serif" }}
              >
                <Lock size={12} />
                Secure checkout · SSL encrypted · Accepted worldwide
              </p>
            </form>

            <aside className="lg:col-span-2 space-y-4">
              <div className="bg-white p-6 shadow-sm" style={{ borderRadius: "12px" }}>
                <h2
                  className="text-lg font-bold mb-3"
                  style={{ fontFamily: "Fraunces, Georgia, serif", color: "#1a2e28" }}
                >
                  Your impact
                </h2>
                {amountLocal > 0 ? (
                  <p
                    className="text-sm leading-relaxed"
                    style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#444" }}
                  >
                    <strong style={{ color: "#0d6e5f" }}>{formatAmount(amountLocal, currency)}</strong>
                    {frequency === "monthly" ? " each month " : " "}
                    {impact.text}.
                  </p>
                ) : (
                  <p className="text-sm" style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#666" }}>
                    Choose an amount to see what your gift can do.
                  </p>
                )}
                <ul className="mt-5 space-y-3">
                  {IMPACTS.map((i) => (
                    <li
                      key={i.usd}
                      className="flex gap-2 text-xs"
                      style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#555" }}
                    >
                      <Heart size={14} className="flex-shrink-0 mt-0.5" style={{ color: "#e85c00" }} />
                      <span>
                        <strong>
                          {formatAmount(convertFromUsd(i.usd, currency.rate, currency.code), currency)}
                        </strong>
                        {" — "}{i.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 text-white" style={{ backgroundColor: "#0f4c3a", borderRadius: "12px" }}>
                <div className="flex items-center gap-2 mb-3">
                  <Globe2 size={18} />
                  <h3 className="font-bold text-sm" style={{ fontFamily: "DM Sans, Arial, sans-serif" }}>
                    Why donate globally?
                  </h3>
                </div>
                <ul
                  className="space-y-2 text-sm text-white/85"
                  style={{ fontFamily: "DM Sans, Arial, sans-serif" }}
                >
                  <li>· Multi-currency gifts from 10 major currencies</li>
                  <li>· Card, PayPal, Apple Pay & Google Pay ready</li>
                  <li>· Funds rescue networks across 40+ countries</li>
                  <li>· 0% diverted to government grants — donor powered</li>
                </ul>
              </div>

              <div className="bg-white p-6 shadow-sm" style={{ borderRadius: "12px" }}>
                <p
                  className="text-xs leading-relaxed"
                  style={{ fontFamily: "DM Sans, Arial, sans-serif", color: "#777" }}
                >
                  <strong>Production note:</strong> This form is a full UI demo. To accept real
                  payments, connect Stripe Checkout / Payment Intents (or PayPal) with your keys
                  and replace the simulated submit handler in <code>Donate.tsx</code>.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
