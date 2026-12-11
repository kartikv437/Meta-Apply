import { FormSchema } from "@/components/forms/DynamicLeadForm";
import { baseFields } from "./base.fields";

export const MbaCounsellingForm: FormSchema = {
  formId: "mbbs-counselling-form",

  redirectUrl: '/mba-counseling-day-april2026-thankyou',

  submitLabel: "Fill your Details",

  fixedCountryId: 101,

  extraPayload: {
    mx_Program_Products: "Study Abroad",
    mx_Country: "India",
  },

  fields: [
    baseFields[0], 
    baseFields[1], 
    baseFields[2], 
    baseFields[3], 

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

      placeholder: "Select your Study Level*",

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

      placeholder: "Preferred Destination*",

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
      name: "preferredCentre'",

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
          label: "Kolkata Experience Centre",
          value: "Kolkata Experience Centre",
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

      ],
    },


    ...baseFields.slice(6),
  ],
};