import { createContext } from "react";
import type { Pledge, PledgeSummary } from "../types";

export interface PledgesContextValue {
  pledges: Pledge[];
  summary: PledgeSummary | null;
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

export const PledgesContext = createContext<PledgesContextValue | undefined>(undefined);
