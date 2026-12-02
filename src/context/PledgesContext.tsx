import React, { useCallback, useEffect, useState } from "react";
import { PledgesContext } from "./pledgesContextObject";
import { getPledgeSummary, listPledges } from "../api/pledgeApi";
import { useAuth } from "../hooks/useAuth";
import type { Pledge, PledgeSummary } from "../types";

export const PledgesProvider = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  const [pledges, setPledges] = useState<Pledge[]>([]);
  const [summary, setSummary] = useState<PledgeSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  const refresh = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    if (!isAuthenticated) {
      setPledges([]);
      setSummary(null);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);
    Promise.all([listPledges(), getPledgeSummary()])
      .then(([pledgeList, summaryData]) => {
        if (cancelled) return;
        setPledges(pledgeList);
        setSummary(summaryData);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Failed to load pledges.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, tick]);

  return (
    <PledgesContext.Provider value={{ pledges, summary, loading, error, refresh }}>
      {children}
    </PledgesContext.Provider>
  );
};
