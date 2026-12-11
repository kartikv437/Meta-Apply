"use client";

import { useEffect, useRef } from "react";
import { useFormPopup } from "@/context/FormPopupContext";
import { FormSchema } from "@/components/forms/DynamicLeadForm";

type Props = {
  shouldOpen: boolean;
  form: FormSchema;
};

export default function AutoOpenCentrePopup({
  shouldOpen,
  form,
}: Props) {
  const { openForm } = useFormPopup();
  const opened = useRef(false);

  useEffect(() => {
    if (!shouldOpen || opened.current) return;

    opened.current = true;

    openForm(form);
  }, [shouldOpen, form, openForm]);

  return null;
}