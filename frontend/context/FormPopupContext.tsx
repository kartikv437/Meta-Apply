"use client";

import { createContext, useContext, useState, ReactNode } from "react";

import { FormSchema } from "@/components/forms/DynamicLeadForm";

import LeadFormModal from "@/components/forms/LeadFormModal";

type ContextType = {
  openForm: (schema: FormSchema, dynamicPayload?: Record<string, string>) => void;
  closeForm: () => void;
};

const FormPopupContext = createContext<ContextType | null>(null);

export function FormPopupProvider({ children }: { children: ReactNode }) {
  const [activeForm, setActiveForm] = useState<FormSchema | null>(null);

  const openForm = (schema: FormSchema, dynamicPayload?: Record<string, string>) => {
    setActiveForm(
      dynamicPayload
        ? {
            ...schema,
            extraPayload: {
              ...schema.extraPayload,
              ...dynamicPayload,
            },
          }
        : schema,
    );
  };

  const closeForm = () => {
    setActiveForm(null);
  };

  return (
    <FormPopupContext.Provider
      value={{
        openForm,
        closeForm,
      }}
    >
      {children}
      {/* GLOBAL MODAL */}
      {activeForm && (
        <LeadFormModal open={true} onClose={closeForm} schema={activeForm} />
      )}
    </FormPopupContext.Provider>
  );
}

export const useFormPopup = () => {
  const context = useContext(FormPopupContext);

  if (!context) {
    throw new Error("useFormPopup must be used inside FormPopupProvider");
  }

  return context;
};
