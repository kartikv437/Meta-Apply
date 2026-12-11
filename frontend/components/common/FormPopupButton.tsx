"use client";

import Button from "@mui/material/Button";

import { useFormPopup } from "@/context/FormPopupContext";

import { baseFields } from "@/config/forms/base.fields";

import { FormField } from "@/components/forms/DynamicLeadForm";

type Props = {
  buttonText: string;
  formId: string;
  submitLabel?: string;
  extraPayload?: Record<string, string>;
  fields?: FormField[];
  buttonProps?: any;
};

export default function FormPopupButton({
  buttonText,
  formId,
  submitLabel,
  extraPayload,
  fields = baseFields,
  buttonProps,
}: Props) {
  const { openForm } = useFormPopup();

  return (
    <Button
      {...buttonProps}
      onClick={() =>
        openForm({
          formId,
          fields,
          submitLabel: submitLabel || "Enquire Now",

          extraPayload,
        })
      }
    >
      {buttonText}
    </Button>
  );
}
