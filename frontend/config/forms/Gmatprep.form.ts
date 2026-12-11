import { FormSchema } from "@/components/forms/DynamicLeadForm";
import { baseFields } from "./base.fields";

export const gmatPrepForm: FormSchema = {
  formId: "gmat-prep-form",

  redirectUrl: '/lp/gmat-prep-thankyou',

  submitLabel: "Book a Free Demo Session",

  fixedCountryId: 101,

  extraPayload: {
    mx_Program_Products: "GMAT",
    mx_Country: "India",
  },

  fields: [
    baseFields[0], 
    baseFields[1], 
    baseFields[2], 
    baseFields[3], 
    baseFields[4], 

    {
      name: "studyLevel",

      type: "select",

      lsKey: "mx_Current_Study_Level",

      placeholder: "Select Your Study Level",

      required: true,

      options: [
        {
          label: "Undergraduate",
          value: "Undergraduate",
        },

        {
          label: "Postgraduate",
          value: "Postgraduate",
        },

        {
          label: "Others",
          value: "Others",
        },
      ],
    },

    ...baseFields.slice(6),
  ],
};