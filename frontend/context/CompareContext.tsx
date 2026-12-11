"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { UniversityCourseRecord } from "@/types/university";

const MAX_COMPARE = 3;

interface CompareContextValue {
  selected: UniversityCourseRecord[];
  isSelected: (id: string | number) => boolean;
  toggleCompare: (record: UniversityCourseRecord) => void;
  clearAll: () => void;
  isFull: boolean;
  isModalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const CompareContext = createContext<CompareContextValue | undefined>(undefined);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<UniversityCourseRecord[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const isSelected = useCallback(
    (id: string | number) => selected.some((r) => r.id === id),
    [selected],
  );

  const toggleCompare = useCallback((record: UniversityCourseRecord) => {
    setSelected((prev) => {
      const exists = prev.some((r) => r.id === record.id);
      if (exists) return prev.filter((r) => r.id !== record.id);
      if (prev.length >= MAX_COMPARE) return prev; // cap at 3, silently ignore
      return [...prev, record];
    });
  }, []);

  const clearAll = useCallback(() => {
    setSelected([]);
    setIsModalOpen(false);
  }, []);

  const openModal = useCallback(() => setIsModalOpen(true), []);
  const closeModal = useCallback(() => setIsModalOpen(false), []);

  return (
    <CompareContext.Provider
      value={{
        selected,
        isSelected,
        toggleCompare,
        clearAll,
        isFull: selected.length >= MAX_COMPARE,
        isModalOpen,
        openModal,
        closeModal,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error("useCompare must be used within CompareProvider");
  return ctx;
}