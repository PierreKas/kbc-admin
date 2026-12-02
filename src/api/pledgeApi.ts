import { api } from "./apiClient";
import type { Pledge, PledgeSummary } from "../types";

export const listPledges = () => api.get<Pledge[]>("/api/pledges");

export const getPledgeSummary = () => api.get<PledgeSummary>("/api/pledges/summary");
