import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Badge, Card, DetailRow, Drawer, EmptyState, PageHeader, Spinner } from "../components/ui";
import { usePledges } from "../hooks/usePledges";
import {
  GIVING_METHOD_LABEL,
  PAYMENT_FREQUENCY_LABEL,
  formatDate,
  money,
} from "../format";
import type { Currency, GivingMethod, PaymentFrequency, Pledge } from "../types";

const PAGE_SIZE = 10;

const FREQUENCY_TONE: Record<PaymentFrequency, "blue" | "amber" | "green"> = {
  ONE_TIME: "blue",
  INSTALMENTS: "amber",
  MONTHLY: "green",
};

const PledgesPage = () => {
  const { pledges, loading, error } = usePledges();
  const [search, setSearch] = useState("");
  const [currencyFilter, setCurrencyFilter] = useState<Currency | "ALL">("ALL");
  const [frequencyFilter, setFrequencyFilter] = useState<PaymentFrequency | "ALL">("ALL");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Pledge | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return pledges.filter((p) => {
      if (currencyFilter !== "ALL" && p.currency !== currencyFilter) return false;
      if (frequencyFilter !== "ALL" && p.paymentFrequency !== frequencyFilter) return false;
      if (!q) return true;
      return (
        p.fullName.toLowerCase().includes(q) ||
        p.phoneNumber.toLowerCase().includes(q) ||
        (p.email ?? "").toLowerCase().includes(q)
      );
    });
  }, [pledges, search, currencyFilter, frequencyFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const resetToFirstPage = () => setPage(1);

  return (
    <div className="p-6 sm:p-8 max-w-7xl mx-auto">
      <PageHeader
        title="Pledges"
        subtitle={`${pledges.length} pledge${pledges.length === 1 ? "" : "s"} submitted so far`}
      />

      {error && (
        <div className="mb-6 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              resetToFirstPage();
            }}
            placeholder="Search by name, phone or email..."
            className="w-full rounded-lg border border-stone-200 bg-white pl-9 pr-3 py-2.5 text-sm outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/15 transition-colors"
          />
        </div>
        <select
          value={currencyFilter}
          onChange={(e) => {
            setCurrencyFilter(e.target.value as Currency | "ALL");
            resetToFirstPage();
          }}
          className="rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-red-500"
        >
          <option value="ALL">All currencies</option>
          <option value="RWF">RWF</option>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
        </select>
        <select
          value={frequencyFilter}
          onChange={(e) => {
            setFrequencyFilter(e.target.value as PaymentFrequency | "ALL");
            resetToFirstPage();
          }}
          className="rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-red-500"
        >
          <option value="ALL">All frequencies</option>
          {(Object.keys(PAYMENT_FREQUENCY_LABEL) as PaymentFrequency[]).map((key) => (
            <option key={key} value={key}>
              {PAYMENT_FREQUENCY_LABEL[key]}
            </option>
          ))}
        </select>
      </div>

      <Card className="overflow-hidden">
        {loading ? (
          <Spinner />
        ) : pageItems.length === 0 ? (
          <EmptyState text={pledges.length === 0 ? "No pledges submitted yet." : "No pledges match your filters."} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-stone-50 text-left">
                  <th className="px-5 py-3 text-[11px] font-semibold text-stone-400 uppercase tracking-wide">Name</th>
                  <th className="px-5 py-3 text-[11px] font-semibold text-stone-400 uppercase tracking-wide">Contact</th>
                  <th className="px-5 py-3 text-[11px] font-semibold text-stone-400 uppercase tracking-wide">Amount</th>
                  <th className="px-5 py-3 text-[11px] font-semibold text-stone-400 uppercase tracking-wide">Frequency</th>
                  <th className="px-5 py-3 text-[11px] font-semibold text-stone-400 uppercase tracking-wide">Method</th>
                  <th className="px-5 py-3 text-[11px] font-semibold text-stone-400 uppercase tracking-wide">Submitted</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {pageItems.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => setSelected(p)}
                    className="hover:bg-stone-50 cursor-pointer transition-colors"
                  >
                    <td className="px-5 py-3.5 font-medium text-stone-800">{p.fullName}</td>
                    <td className="px-5 py-3.5 text-stone-500">
                      <div>{p.phoneNumber}</div>
                      {p.email && <div className="text-xs text-stone-400">{p.email}</div>}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-stone-900 whitespace-nowrap">
                      {money(p.amount, p.currency)}
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge tone={FREQUENCY_TONE[p.paymentFrequency]}>
                        {PAYMENT_FREQUENCY_LABEL[p.paymentFrequency]}
                      </Badge>
                    </td>
                    <td className="px-5 py-3.5 text-stone-500">{GIVING_METHOD_LABEL[p.givingMethod]}</td>
                    <td className="px-5 py-3.5 text-stone-400 whitespace-nowrap">{formatDate(p.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && filtered.length > 0 && (
          <div className="flex items-center justify-between px-5 py-3.5 border-t border-stone-100 text-xs text-stone-500">
            <span>
              Showing {(currentPage - 1) * PAGE_SIZE + 1} to{" "}
              {Math.min(currentPage * PAGE_SIZE, filtered.length)} of {filtered.length}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                disabled={currentPage <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="px-2.5 py-1.5 rounded-md border border-stone-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-stone-50"
              >
                Previous
              </button>
              <span className="px-2">
                {currentPage} / {totalPages}
              </span>
              <button
                disabled={currentPage >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="px-2.5 py-1.5 rounded-md border border-stone-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-stone-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </Card>

      <Drawer open={!!selected} onClose={() => setSelected(null)} title="Pledge details">
        {selected && (
          <>
            <div className="rounded-xl bg-gradient-to-br from-amber-50 to-red-50 border border-amber-100 p-4">
              <p className="text-[10px] font-semibold text-amber-700 uppercase tracking-wide mb-1">
                Pledged amount
              </p>
              <p className="text-2xl font-bold text-stone-900">
                {money(selected.amount, selected.currency)}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <DetailRow label="Full name" value={selected.fullName} />
              <DetailRow label="Phone number" value={selected.phoneNumber} />
              <DetailRow label="Email" value={selected.email ?? "Not provided"} />
              <DetailRow
                label="Payment frequency"
                value={PAYMENT_FREQUENCY_LABEL[selected.paymentFrequency]}
              />
              <DetailRow label="Giving method" value={GIVING_METHOD_LABEL[selected.givingMethod as GivingMethod]} />
              <DetailRow label="Submitted" value={formatDate(selected.createdAt)} />
            </div>
          </>
        )}
      </Drawer>
    </div>
  );
};

export default PledgesPage;
