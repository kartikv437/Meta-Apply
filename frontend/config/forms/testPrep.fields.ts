import { FormSchema } from "@/components/forms/DynamicLeadForm";

import { baseFields } from "./base.fields";

export const testPrepForm: FormSchema = {
  formId: "test-prep",

  submitLabel: "Enquire Now",

  extraPayload: {
    mx_Program_Products: "Test Prep",

    mx_Marketing_Pages: "Test Prep Main page",
  },

  fields: [
    baseFields[0],
    baseFields[1],
    baseFields[2],

    {
      name: "preferredTest",

      type: "multiselect",

      lsKey: "mx_Preferred_Test",

      placeholder: "Preferred Test (Select Multiple)",

      required: true,

      multiple: true,

      options: [
        {
          label: "IELTS",
          value: "IELTS",
        },

        {
          label: "TOEFL",
          value: "TOEFL",
        },

        {
          label: "SAT",
          value: "SAT",
        },

        {
          label: "AP",
          value: "AP",
        },

        {
          label: "dMAT",
          value: "dMAT",
        },

        {
          label: "GRE",
          value: "GRE",
        },

        {
          label: "GMAT",
          value: "GMAT",
        },

        {
          label: "PTE",
          value: "PTE",
        },

        {
          label: "Duolingo",
          value: "Duolingo",
        },
      ],
    },

    ...baseFields.slice(3),
  ],
};
