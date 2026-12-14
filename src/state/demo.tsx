import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type DemoLoanRequest = {
  id: string;
  amount: number;
  createdAt: string;
  status: "Submitted · demo";
};

type DemoState = {
  requests: DemoLoanRequest[];
  addRequest: (amount: number) => void;
};

const DemoContext = createContext<DemoState | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [requests, setRequests] = useState<DemoLoanRequest[]>([]);

  const value = useMemo<DemoState>(() => ({
    requests,
    addRequest: (amount) => {
      setRequests((current) => [{
        id: String(Date.now()),
        amount,
        createdAt: new Date().toISOString(),
        status: "Submitted · demo",
      }, ...current]);
    },
  }), [requests]);

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const value = useContext(DemoContext);
  if (!value) throw new Error("useDemo must be used within DemoProvider");
  return value;
}
