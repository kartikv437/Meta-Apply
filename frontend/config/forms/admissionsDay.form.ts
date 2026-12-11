import { FormSchema } from "@/components/forms/DynamicLeadForm";
import { baseFields } from "./base.fields";

export const admissionsDayForm: FormSchema = {
  formId: "admissions-day-form",

  submitLabel: "Fill your Details",

  redirectUrl: '/lp/admissions-day-2026-thankyou',

  fixedCountryId: 101,

  extraPayload: {
    mx_Program_Products: "Study Abroad",
  },

  fields: [
    baseFields[0], 
    baseFields[1], 
    baseFields[2], 

    {
      name: "enquireBy",

      type: "select",

      lsKey: "mx_Event_Enquiry_by",

      placeholder: "Enquiry By*",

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

        {
          label: "Working Professional",
          value: "Working Professional",
        },
      ],
    },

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
      name: "PreferDestination",

      type: "select",

      lsKey: "mx_Study_Preferred_Country",

      placeholder: "Preferred destinations*",

      required: true,

      options: [
        {
          label: "USA",
          value: "USA",
        },

        {
          label: "Russia",
          value: "Russia",
        },

        {
          label: "Georgia",
          value: "Georgia",
        },
        
        {
          label: "Türkiye",
          value: "Türkiye",
        },

        {
          label: "Azerbaijan",
          value: "Azerbaijan",
        },

        {
          label: "Hungary",
          value: "Hungary",
        },

        {
          label: "Kyrgyzstan",
          value: "Kyrgyzstan",
        },
        
        {
          label: "Uzbekistan",
          value: "Uzbekistan",
        },

        {
          label: "Kazakhstan",
          value: "Kazakhstan",
        },

        {
          label: "Caribbean Islands",
          value: "Caribbean Islands",
        },

        {
          label: "UK",
          value: "UK",
        },

        {
          label: "Others",
          value: "Others",
        },
      ],
    },

    {
      name: "Preferred_Center",

      type: "select",

      lsKey: "mx_Preferred_Center",

      placeholder: "Nearest Study Abroad Centre*",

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
      ],
    },

    ...baseFields.slice(6),
  ],
};