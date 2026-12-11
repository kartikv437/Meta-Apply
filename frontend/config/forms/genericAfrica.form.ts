import { FormSchema } from "@/components/forms/DynamicLeadForm";
import { baseFields } from "./base.fields";

export const AfricaGenericForm: FormSchema = {
  formId: "UAE-generic-form",

  submitLabel: "Register Now",

  redirectUrl: "/lp/study-abroad-generic-international-africa-thankyou",

  fixedPhoneCode: true,

  fixedPhoneCodeValue: "27",

  extraPayload: {
    mx_Program_Products: "Study Abroad",
  },

  fields: [
    baseFields[0],
    baseFields[1],
    baseFields[2],

    {
      name: "studyLevel",

      type: "select",

      lsKey: "mx_Current_Study_Level",

      placeholder: "Current study level*",

      required: true,

      options: [
        {
          label: "12th",
          value: "12th",
        },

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

    {
      name: "preferCountry",

      type: "select",

      lsKey: "mx_Study_Preferred_Country",

      placeholder: "Preferred Country",

      required: true,

      options: [
        {
          label: "USA",
          value: "USA",
        },

        {
          label: "UK",
          value: "UK",
        },

        {
          label: "UAE",
          value: "UAE",
        },
        
        {
          label: "Canada",
          value: "Canada",
        },

        {
          label: "Australia",
          value: "Australia",
        },

        {
          label: "France",
          value: "France",
        },

        {
          label: "Germany",
          value: "Germany",
        },
        
        {
          label: "Ireland",
          value: "Ireland",
        },

        {
          label: "Malta",
          value: "Malta",
        },

        {
          label: "Spain",
          value: "Spain",
        },

        {
          label: "Hungary",
          value: "Hungary",
        },

        {
          label: "Netherlands",
          value: "Netherlands",
        },

        {
          label: "Switzerland",
          value: "Switzerland",
        },

        {
          label: "Grenada",
          value: "Grenada",
        },

        {
          label: "Anguilla",
          value: "Anguilla",
        },

        {
          label: "Others",
          value: "Others",
        },
      ],
    },

    {
      name: "preferIntake",

      type: "select",

      lsKey: "mx_Prefer_Intake",

      placeholder: "Preferred Intake",

      required: true,

      options: [
        {
          label: "Jan 2026",
          value: "Jan 2026",
        },

        {
          label: "May 2026",
          value: "May 2026",
        },

        {
          label: "Sept 2026",
          value: "Sept 2026",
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
