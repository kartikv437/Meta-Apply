import { FormSchema } from "@/components/forms/DynamicLeadForm";
import { baseFields } from "./base.fields";

export const satPrepForm: FormSchema = {
  formId: "sat-prep-form",

  redirectUrl: '/lp/sat-prep-thankyou',

  submitLabel: "Book a Free Demo Session",

  fixedCountryId: 101,

  extraPayload: {
    mx_Program_Products: "SAT",
    mx_Country: "India",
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

      lsKey: "mx_Event_Enquiry_by",

      placeholder: "Are you a Student/Parent?",

      required: true,

      options: [
        {
          label: "Student",
          value: "Student",
        },

        {
          label: "Parent",
          value: "Parent",
        },
      ],
    },

    {
      name: "studyLevel",

      type: "select",

      lsKey: "mx_Study_Level",

      placeholder: "Select Your Study Level",

      required: true,

      options: [
        {
          label: "8th Standard",
          value: "8th Standard",
        },

        {
          label: "9th Standard",
          value: "9th Standard",
        },

        {
          label: "10th Standard",
          value: "10th Standard",
        },

        {
          label: "11th Standard",
          value: "11th Standard",
        },

        {
          label: "12th Standard",
          value: "12th Standard",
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