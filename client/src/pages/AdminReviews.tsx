import { useEffect, useState, useCallback } from "react";

interface ReviewRequestRow {
  id: number;
  token: string;
  customerName: string;
  customerEmail: string;
  jobType: string;
  jobId: string;
  sentAt: string;
  openedAt: string | null;
  clickedAt: string | null;
  reviewReceived: boolean;
  reviewReceivedAt: string | null;
}

interface Stats {
  monthToDateSent: number;
  monthToDateClicked: number;
  monthToDateReceived: number;
  target: number;
}

interface CtaStats {
  total: number;
  monthToDate: number;
  today: number;
  byPath: { path: string; count: number }[];
  byLabel: { label: string; count: number }[];
}

const PIN_STORAGE_KEY = "rcc_admin_pin";

function formatDate(iso: string | null): string {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return "—";
  }
}

export default function AdminReviews() {
  const [pin, setPin] = useState<string>("");
  const [pinInput, setPinInput] = useState<string>("");
  const [authError, setAuthError] = useState<string>("");
  const [rows, setRows] = useState<ReviewRequestRow[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [ctaStats, setCtaStats] = useState<CtaStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = window.sessionStorage.getItem(PIN_STORAGE_KEY) || "";
      if (saved) setPin(saved);
    }
  }, []);

  const load = useCallback(async (usePin: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/review-requests", {
        headers: { "x-admin-pin": usePin },
      });
      if (res.status === 401) {
        setPin("");
        window.sessionStorage.removeItem(PIN_STORAGE_KEY);
        setAuthError("Session expired. Please re-enter PIN.");
        return;
      }
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Failed (${res.status})`);
      }
      const data = await res.json();
      setRows(data.requests || []);
      setStats(data.stats || null);

      try {
        const ctaRes = await fetch("/api/admin/cta-clicks", {
          headers: { "x-admin-pin": usePin },
        });
        if (ctaRes.ok) {
          setCtaStats(await ctaRes.json());
        }
      } catch {
        /* non-fatal: CTA stats are secondary */
      }
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Failed to load review requests.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (pin) load(pin);
  }, [pin, load]);

  const submitPin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    try {
      const res = await fetch("/api/admin/verify-pin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: pinInput }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Invalid PIN");
      }
      window.sessionStorage.setItem(PIN_STORAGE_KEY, pinInput);
      setPin(pinInput);
      setPinInput("");
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Invalid PIN";
      setAuthError(msg);
    }
  };

  const toggleReceived = async (row: ReviewRequestRow) => {
    const next = !row.reviewReceived;
    setRows((r) => r.map((x) => (x.id === row.id ? { ...x, reviewReceived: next } : x)));
    try {
      const res = await fetch(`/api/admin/review-requests/${row.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "x-admin-pin": pin },
        body: JSON.stringify({ reviewReceived: next }),
      });
      if (!res.ok) throw new Error("update failed");
      load(pin);
    } catch {
      setRows((r) => r.map((x) => (x.id === row.id ? { ...x, reviewReceived: !next } : x)));
    }
  };

  const logout = () => {
    window.sessionStorage.removeItem(PIN_STORAGE_KEY);
    setPin("");
    setRows([]);
    setStats(null);
    setCtaStats(null);
  };

  if (!pin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <form
          onSubmit={submitPin}
          className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm"
          data-testid="form-admin-pin"
        >
          <h1
            className="text-2xl font-bold mb-2"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Admin Reviews
          </h1>
          <p className="text-sm text-gray-600 mb-6">
            Enter the admin PIN to view review-request activity.
          </p>
          <input
            type="password"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            placeholder="Admin PIN"
            className="w-full border border-gray-300 rounded px-3 py-2 mb-3"
            autoFocus
            data-testid="input-admin-pin"
          />
          {authError && (
            <p className="text-sm text-red-600 mb-3" data-testid="text-auth-error">
              {authError}
            </p>
          )}
          <button
            type="submit"
            className="w-full text-white font-semibold py-2 rounded"
            style={{ backgroundColor: "#9e1b22" }}
            data-testid="button-admin-login"
          >
            Sign in
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8" data-testid="page-admin-reviews">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1
            className="text-2xl sm:text-3xl font-bold"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Review Requests
          </h1>
          <button
            onClick={logout}
            className="text-sm text-gray-600 hover:text-gray-900 underline"
            data-testid="button-admin-logout"
          >
            Sign out
          </button>
        </div>

        {stats && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            <StatCard
              label="MTD Sent"
              value={stats.monthToDateSent}
              testId="stat-mtd-sent"
            />
            <StatCard
              label="MTD Clicked"
              value={stats.monthToDateClicked}
              testId="stat-mtd-clicked"
            />
            <StatCard
              label="MTD Reviews Received"
              value={stats.monthToDateReceived}
              testId="stat-mtd-received"
              accent={stats.monthToDateReceived >= stats.target}
            />
            <StatCard
              label="Monthly Target"
              value={stats.target}
              testId="stat-target"
            />
          </div>
        )}

        <div className="mb-8" data-testid="section-cta-clicks">
          <h2
            className="text-xl sm:text-2xl font-bold mb-4"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Quote CTA Clicks
          </h2>
          {ctaStats ? (
            <>
              <div className="grid grid-cols-3 gap-4 mb-4">
                <StatCard
                  label="Clicks Today"
                  value={ctaStats.today}
                  testId="stat-cta-today"
                />
                <StatCard
                  label="Clicks This Month"
                  value={ctaStats.monthToDate}
                  testId="stat-cta-mtd"
                />
                <StatCard
                  label="Clicks All Time"
                  value={ctaStats.total}
                  testId="stat-cta-total"
                />
              </div>
              <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">
                By Page
              </h3>
              <div className="bg-white rounded-lg shadow overflow-x-auto">
                <table className="w-full text-sm" data-testid="table-cta-clicks">
                  <thead className="bg-gray-100 text-left">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Page</th>
                      <th className="px-4 py-3 font-semibold text-right">Clicks</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ctaStats.byPath.length === 0 && (
                      <tr>
                        <td colSpan={2} className="px-4 py-6 text-center text-gray-500">
                          No quote CTA clicks recorded yet.
                        </td>
                      </tr>
                    )}
                    {ctaStats.byPath.map((p) => (
                      <tr
                        key={p.path}
                        className="border-t border-gray-100"
                        data-testid={`row-cta-${p.path}`}
                      >
                        <td className="px-4 py-3 font-mono text-xs break-all">
                          {p.path}
                        </td>
                        <td className="px-4 py-3 text-right font-semibold">
                          {p.count}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2 mt-6">
                By Button
              </h3>
              <div className="bg-white rounded-lg shadow overflow-x-auto">
                <table className="w-full text-sm" data-testid="table-cta-clicks-by-label">
                  <thead className="bg-gray-100 text-left">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Button</th>
                      <th className="px-4 py-3 font-semibold text-right">Clicks</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ctaStats.byLabel.length === 0 && (
                      <tr>
                        <td colSpan={2} className="px-4 py-6 text-center text-gray-500">
                          No quote CTA clicks recorded yet.
                        </td>
                      </tr>
                    )}
                    {ctaStats.byLabel.map((l) => (
                      <tr
                        key={l.label}
                        className="border-t border-gray-100"
                        data-testid={`row-cta-label-${l.label}`}
                      >
                        <td className="px-4 py-3 font-mono text-xs break-all">
                          {l.label}
                        </td>
                        <td className="px-4 py-3 text-right font-semibold">
                          {l.count}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <p className="text-sm text-gray-500">Loading CTA click data…</p>
          )}
        </div>

        {error && (
          <p className="text-red-600 mb-4" data-testid="text-error">
            {error}
          </p>
        )}

        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="w-full text-sm" data-testid="table-review-requests">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="px-4 py-3 font-semibold">Customer</th>
                <th className="px-4 py-3 font-semibold">Sent</th>
                <th className="px-4 py-3 font-semibold">Opened</th>
                <th className="px-4 py-3 font-semibold">Clicked</th>
                <th className="px-4 py-3 font-semibold">Review Received</th>
              </tr>
            </thead>
            <tbody>
              {loading && rows.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-gray-500">
                    Loading…
                  </td>
                </tr>
              )}
              {!loading && rows.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-gray-500">
                    No review requests yet.
                  </td>
                </tr>
              )}
              {rows.map((r) => (
                <tr
                  key={r.id}
                  className="border-t border-gray-100"
                  data-testid={`row-review-${r.id}`}
                >
                  <td className="px-4 py-3">
                    <div className="font-medium" data-testid={`text-name-${r.id}`}>
                      {r.customerName}
                    </div>
                    <div className="text-xs text-gray-500">{r.customerEmail}</div>
                    {r.jobType && (
                      <div className="text-xs text-gray-400">{r.jobType}</div>
                    )}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {formatDate(r.sentAt)}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {r.openedAt ? (
                      <span className="text-green-700">{formatDate(r.openedAt)}</span>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {r.clickedAt ? (
                      <span className="text-green-700">{formatDate(r.clickedAt)}</span>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={r.reviewReceived}
                        onChange={() => toggleReceived(r)}
                        className="h-4 w-4"
                        data-testid={`checkbox-received-${r.id}`}
                      />
                      <span className="text-sm">
                        {r.reviewReceived
                          ? `Received ${formatDate(r.reviewReceivedAt)}`
                          : "Not yet"}
                      </span>
                    </label>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  testId,
  accent,
}: {
  label: string;
  value: number;
  testId: string;
  accent?: boolean;
}) {
  return (
    <div
      className="bg-white rounded-lg shadow p-4"
      data-testid={testId}
    >
      <div className="text-xs uppercase tracking-wide text-gray-500">{label}</div>
      <div
        className="text-3xl font-bold mt-1"
        style={{
          fontFamily: "Montserrat, sans-serif",
          color: accent ? "#16a34a" : "#111827",
        }}
      >
        {value}
      </div>
    </div>
  );
}
