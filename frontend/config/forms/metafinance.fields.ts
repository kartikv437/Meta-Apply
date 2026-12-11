import { FormSchema } from "@/components/forms/DynamicLeadForm";
import { baseFields } from "./base.fields";

export const metafinanceForm: FormSchema = {
  formId: "metafinance-form",

  submitLabel: "Enquire Now",

  extraPayload: {
    mx_Program_Products: "Study Abroad",
    mx_Marketing_Pages: "MetaFinance page",
  },

  fields: [
    baseFields[0],
    baseFields[1],
    baseFields[2],

    {
      name: "enquiryBy",

      type: "select",

      lsKey: "mx_Course_Level",

      placeholder: "Select Course Level*",

      required: true,

      options: [
        {
          label: "Undergraduate",
          value: "Undergraduate",
        },

        {
          label: "UG Diploma",
          value: "UG Diploma",
        },

        {
          label: "Masters",
          value: "Masters",
        },

        {
          label: "PG Diploma",
          value: "PG Diploma",
        },

        {
          label: "Phd",
          value: "Phd",
        },

        {
          label: "Other",
          value: "Other",
        },
      ],
    },

    ...baseFields.slice(3),
  ],
};