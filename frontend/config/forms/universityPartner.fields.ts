import { FormSchema } from "@/components/forms/DynamicLeadForm";
import { baseFields } from "./base.fields";

export const UniversityPartner: FormSchema = {
  formId: "university-partner-form",

  submitLabel: "Enquire Now",

  extraPayload: {
    mx_Program_Products: "University Partnership",
    mx_Marketing_Pages: "University Partner page",
  },

  fields: [
    baseFields[0],
    baseFields[1],
    baseFields[2],

    {
      name: "business",

      type: "text",

      lsKey: "mx_Name_Of_The_Institute",

      placeholder: "Enter Name Of The Institute*",

      required: true,
    },

    {
      name: "designation",

      type: "text",

      lsKey: "mx_Designations",

      placeholder: "Enter Designation*",

      required: true,
    },

    ...baseFields.slice(3),
  ],
};