"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { UniversityCourseRecord } from "@/types/university";

interface ApplySelectionContextValue {
  selected: UniversityCourseRecord[];
  selectedCount: number;
  isSelected: (id: string | number) => boolean;
  toggleSelect: (record: UniversityCourseRecord) => void;
  clearAll: () => void;
  isFull: boolean;
}

const MAX_SELECTION = 5; 

const ApplySelectionContext = createContext<ApplySelectionContextValue | undefined>(undefined);

export function ApplySelectionProvider({ children }: { children: ReactNode }) {
  
  const [selected, setSelected] = useState<UniversityCourseRecord[]>([]);

  const isSelected = useCallback(
    (id: string | number) => selected.some((r) => r.id === id),
    [selected],
  );

  const toggleSelect = useCallback(
    (record: UniversityCourseRecord) => {
      setSelected((prev) => {
        const exists = prev.some((r) => r.id === record.id);

        if (exists) {
          return prev.filter((r) => r.id !== record.id);
        }

        if (prev.length >= MAX_SELECTION) {
          return prev;
        }

        return [...prev, record];
      });
    },
    [],
  );

  const clearAll = useCallback(() => setSelected([]), []);

  const isFull = selected.length >= MAX_SELECTION;

  return (
    <ApplySelectionContext.Provider value={{ selected, selectedCount: selected.length, isSelected, toggleSelect, clearAll, isFull }}>
      {children}
    </ApplySelectionContext.Provider>
  );
}

export function useApplySelection() {
  const ctx = useContext(ApplySelectionContext);
  if (!ctx) throw new Error("useApplySelection must be used within ApplySelectionProvider");
  return ctx;
}