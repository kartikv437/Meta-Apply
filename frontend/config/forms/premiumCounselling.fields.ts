import { FormSchema } from "@/components/forms/DynamicLeadForm";
import { baseFields } from "./base.fields";

export const premiumCounsellingForm: FormSchema = {
  formId: "premiumCounselling",

  submitLabel: "Enquire Now",

  extraPayload: {
    mx_Program_Products: "Premium Counselling",
    mx_Marketing_Pages: "Premium Counselling page",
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

      lsKey: "mx_Current_Study_Level",

      placeholder: "Current Study Level*",

      required: true,

      options: [
        {
          label: "12th",
          value: "12th",
        },

        {
          label: "Undegraduate",
          value: "Undegraduate",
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

    ...baseFields.slice(5),
  ],
};