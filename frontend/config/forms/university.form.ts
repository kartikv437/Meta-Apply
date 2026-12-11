import { FormSchema } from "@/components/forms/DynamicLeadForm";
import { baseFields } from "./base.fields";

export const universityForm: FormSchema = {
  formId: "university-form",

  submitLabel: "Enquire Now",

  extraPayload: {
    mx_Program_Products: "Study Abroad",
    mx_Marketing_Pages: "University page",
  },

  fields: baseFields,
};