import { useContext } from "react";
import { PledgesContext } from "../context/pledgesContextObject";

export const usePledges = () => {
  const ctx = useContext(PledgesContext);
  if (!ctx) throw new Error("usePledges must be used within a PledgesProvider");
  return ctx;
};
