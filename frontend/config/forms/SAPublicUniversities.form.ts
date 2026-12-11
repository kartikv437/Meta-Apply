import { FormSchema } from "@/components/forms/DynamicLeadForm";
import { baseFields } from "./base.fields";

export const SApublicUniversities: FormSchema = {
  formId: "public-universities-form",

  redirectUrl: '/lp/study-abroad-public-universities-thankyou',

  submitLabel: "Apply Now",

  fixedCountryId: 101,

  extraPayload: {
    mx_Program_Products: "Premium Counselling",
    mx_Country: "India",
  },

  fields: [
    baseFields[0], 
    baseFields[1], 
    baseFields[2], 
    baseFields[3], 
    baseFields[4], 

    {
      name: "preferredDestination",

      type: "multiselect",

      lsKey: "mx_Preferred_Destinations",

      placeholder: "Preferred Destinations (Select Multiple)",

      required: true,

      multiple: true,

      options: [
        {
          label: "UK",
          value: "UK",
        },

        {
          label: "USA",
          value: "USA",
        },

        {
          label: "Germany",
          value: "Germany",
        },

        {
          label: "France",
          value: "France",
        },

        {
          label: "Italy",
          value: "Italy",
        },

        {
          label: "Singapore",
          value: "Singapore",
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