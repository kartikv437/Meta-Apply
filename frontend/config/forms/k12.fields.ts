import { FormSchema } from "@/components/forms/DynamicLeadForm";
import { baseFields } from "./base.fields";

export const K12Form: FormSchema = {
  formId: "k12-form",

  submitLabel: "Enquire Now",

  extraPayload: {
    mx_Program_Products: "K-12",
    mx_Marketing_Pages: "K-12 Page",
  },

  fields: [
    baseFields[0],
    baseFields[1],
    baseFields[2],
    baseFields[3],
    baseFields[4],

    {
      name: "enquiryBy",

      type: "select",

      lsKey: "mx_Current_Grade",

      placeholder: "Select Current Grade*",

      required: true,

      options: [
        {
          label: "Grade K-5",
          value: "Grade K-5",
        },

        {
          label: "Grades 6-8",
          value: "Grades 6-8",
        },

        {
          label: "Grades 9-12",
          value: "Grades 9-12",
        },
      ],
    },

    ...baseFields.slice(6),
  ],
};