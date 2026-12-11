import { FormSchema } from "@/components/forms/DynamicLeadForm";
import { baseFields } from "./base.fields";

export const baseForm: FormSchema = {
  formId: "common-form",

  submitLabel: "Enquire Now",

  extraPayload: {
    mx_Program_Products: "",
    mx_Marketing_Pages: "",
    mx_Marketing_Sub_Pages: "",
  },

  fields: baseFields,
};