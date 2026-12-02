import { Link } from "react-router-dom";
import { HandCoins, RefreshCw, TrendingUp, Users, Wallet } from "lucide-react";
import { Card, EmptyState, PageHeader, Spinner, StatCard } from "../components/ui";
import { usePledges } from "../hooks/usePledges";
import {
  GIVING_METHOD_LABEL,
  PAYMENT_FREQUENCY_LABEL,
  formatDate,
  money,
} from "../format";
import type { GivingMethod, PaymentFrequency } from "../types";

function BreakdownBar({
  label,
  count,
  total,
  colorClass,
}: {
  label: string;
  count: number;
  total: number;
  colorClass: string;
}) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div>
      <div className="flex items-center justify-between text-xs mb-1">
        <span className="text-stone-600 font-medium">{label}</span>
        <span className="text-stone-400">
          {count} &middot; {pct}%
        </span>
      </div>
      <div className="h-2 rounded-full bg-stone-100 overflow-hidden">
        <div className={`h-full rounded-full ${colorClass}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

const FREQUENCY_COLORS: Record<PaymentFrequency, string> = {
  ONE_TIME: "bg-blue-500",
  INSTALMENTS: "bg-amber-500",
  MONTHLY: "bg-green-500",
};

const METHOD_COLORS: Record<GivingMethod, string> = {
  NOT_DECIDED: "bg-stone-400",
  MOBILE_MONEY: "bg-amber-500",
  BANK_TRANSFER: "bg-blue-500",
  CASH: "bg-green-500",
  OTHER: "bg-stone-500",
};

function TrendChart({ data }: { data: { date: string; count: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.count));
  return (
    <div className="flex items-end gap-1.5 h-32">
      {data.map((d) => {
        const h = Math.round((d.count / max) * 100);
        const day = new Date(d.date);
        const label = Number.isNaN(day.getTime())
          ? d.date.slice(5)
          : day.toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit" });
        return (
          <div key={d.date} className="flex-1 flex flex-col items-center gap-1.5 group">
            <div className="w-full flex-1 flex items-end">
              <div
                className="w-full rounded-t bg-gradient-to-t from-amber-500 to-red-500 group-hover:opacity-80 transition-opacity min-h-[2px]"
                style={{ height: `${Math.max(h, d.count > 0 ? 6 : 2)}%` }}
                title={`${label}: ${d.count} pledge${d.count === 1 ? "" : "s"}`}
              />
            </div>
            <span className="text-[9px] text-stone-400 rotate-0">{label}</span>
          </div>
        );
      })}
    </div>
  );
}

const DashboardPage = () => {
  const { summary, loading, error, refresh } = usePledges();

  return (
    <div className="p-6 sm:p-8 max-w-7xl mx-auto">
      <PageHeader
        title="Dashboard"
        subtitle="Overview of all pledges toward the building project"
        actions={
          <button
            onClick={refresh}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 border border-stone-200 rounded-lg px-3 py-2 hover:bg-stone-50 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh
          </button>
        }
      />

      {error && (
        <div className="mb-6 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading || !summary ? (
        <Spinner />
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <StatCard
              label="Total pledges"
              value={summary.totalPledges}
              icon={<Users className="w-4.5 h-4.5" />}
              accent="stone"
            />
            <StatCard
              label="Pledged in RWF"
              value={money(summary.totalAmountByCurrency.RWF ?? 0, "RWF")}
              sub={`${summary.countByCurrency.RWF ?? 0} pledge(s)`}
              icon={<Wallet className="w-4.5 h-4.5" />}
              accent="amber"
            />
            <StatCard
              label="Pledged in USD"
              value={money(summary.totalAmountByCurrency.USD ?? 0, "USD")}
              sub={`${summary.countByCurrency.USD ?? 0} pledge(s)`}
              icon={<Wallet className="w-4.5 h-4.5" />}
              accent="green"
            />
            <StatCard
              label="Pledged in EUR"
              value={money(summary.totalAmountByCurrency.EUR ?? 0, "EUR")}
              sub={`${summary.countByCurrency.EUR ?? 0} pledge(s)`}
              icon={<Wallet className="w-4.5 h-4.5" />}
              accent="blue"
            />
          </div>

          <div className="grid lg:grid-cols-3 gap-5 mb-6">
            <Card className="p-5 lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4 text-stone-400" />
                <h2 className="text-sm font-semibold text-stone-900">
                  Pledges in the last 14 days
                </h2>
              </div>
              <TrendChart data={summary.pledgesPerDay} />
            </Card>

            <Card className="p-5">
              <h2 className="text-sm font-semibold text-stone-900 mb-4">Payment frequency</h2>
              <div className="space-y-3">
                {(Object.keys(PAYMENT_FREQUENCY_LABEL) as PaymentFrequency[]).map((key) => (
                  <BreakdownBar
                    key={key}
                    label={PAYMENT_FREQUENCY_LABEL[key]}
                    count={summary.countByPaymentFrequency[key] ?? 0}
                    total={summary.totalPledges}
                    colorClass={FREQUENCY_COLORS[key]}
                  />
                ))}
              </div>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-5">
            <Card className="p-5 lg:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-stone-900">Recent pledges</h2>
                <Link to="/pledges" className="text-xs font-semibold text-red-600 hover:underline">
                  View all
                </Link>
              </div>
              {summary.recentPledges.length === 0 ? (
                <EmptyState text="No pledges submitted yet." />
              ) : (
                <div className="divide-y divide-stone-100">
                  {summary.recentPledges.map((p) => (
                    <div key={p.id} className="py-3 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-stone-800 truncate">{p.fullName}</p>
                        <p className="text-xs text-stone-400">{formatDate(p.createdAt)}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-semibold text-stone-900">
                          {money(p.amount, p.currency)}
                        </p>
                        <p className="text-[11px] text-stone-400">
                          {PAYMENT_FREQUENCY_LABEL[p.paymentFrequency]}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            <Card className="p-5">
              <div className="flex items-center gap-2 mb-4">
                <HandCoins className="w-4 h-4 text-stone-400" />
                <h2 className="text-sm font-semibold text-stone-900">Giving method</h2>
              </div>
              <div className="space-y-3">
                {(Object.keys(GIVING_METHOD_LABEL) as GivingMethod[]).map((key) => (
                  <BreakdownBar
                    key={key}
                    label={GIVING_METHOD_LABEL[key]}
                    count={summary.countByGivingMethod[key] ?? 0}
                    total={summary.totalPledges}
                    colorClass={METHOD_COLORS[key]}
                  />
                ))}
              </div>
            </Card>
          </div>
        </>
      )}
    </div>
  );
};

export default DashboardPage;
