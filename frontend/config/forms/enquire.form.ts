import { FormSchema } from "@/components/forms/DynamicLeadForm";
import { baseFields } from "./base.fields";

export const enquireForm: FormSchema = {
  formId: "enquire-form",

  submitLabel: "Book a Free Counselling",

  fixedCountryId: 101,

  extraPayload: {
    mx_Marketing_Pages: "QR Code Enquiry",
    Source: "QR Code",
    mx_Country: "India",
  },

  fields: [
    baseFields[0], 
    baseFields[1], 
    baseFields[2], 
    baseFields[3], 
    baseFields[4], 

    {
      name: "interestedIn",

      type: "select",

      lsKey: "mx_Interested_Product",

      placeholder: "Interested In*",

      required: true,

      options: [
        {
          label: "Career Counselling",
          value: "Career Counselling",
        },

        {
          label: "IELTS",
          value: "IELTS",
        },

        {
          label: "Study Abroad",
          value: "Study Abroad",
        },

        {
          label: "MBBS Abroad",
          value: "MBBS Abroad",
        },
      ],
    },

    ...baseFields.slice(5),
  ],
};