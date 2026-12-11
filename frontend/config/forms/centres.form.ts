import { FormSchema } from "@/components/forms/DynamicLeadForm";
import { baseFields } from "./base.fields";

export const centresForm: FormSchema = {
  formId: "centres",

  submitLabel: "Enquire Now",

  extraPayload: {
    mx_Program_Products: "Study Abroad",
    mx_Marketing_Pages: "EC Centres Page",
  },

  fields: [
    baseFields[0],
    baseFields[1],
    baseFields[2],

    {
      name: "preferredTest",

      type: "select",

      lsKey: "mx_Preferred_Center",

      placeholder: "Select Preferred Center*",

      required: true,

      options: [
        {
          label: "Ahmedabad Experience Centre",
          value: "Ahmedabad Experience Centre",
        },

        {
          label: "Bengaluru Experience Centre",
          value: "Bengaluru Experience Centre",
        },

        {
          label: "Jaipur Experience Centre",
          value: "Jaipur Experience Centre",
        },

        {
          label: "Pune Experience Centre",
          value: "Pune Experience Centre",
        },

        {
          label: "Hyderabad Experience Centre",
          value: "Hyderabad Experience Centre",
        },

        {
          label: "Kolkata Experience Centre",
          value: "Kolkata Experience Centre",
        },

        {
          label: "Noida Experience Centre",
          value: "Noida Experience Centre",
        },
      ],
    },

    ...baseFields.slice(3),
  ],
};
