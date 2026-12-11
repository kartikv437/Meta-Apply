import { FormSchema } from "@/components/forms/DynamicLeadForm";
import { baseFields } from "./base.fields";

export const ReferAndEarn: FormSchema = {
  formId: "refer-and-earn",

  submitLabel: "Enquire Now",

  extraPayload: {
    mx_Program_Products: "Study Abroad",
    mx_Marketing_Pages: "Refer & Earn",
  },

  fields: [
    {
      name: "referralName",
      type: "text",
      lsKey: "mx_Referrer_Name",
      placeholder: "Your Name*",
      required: true,
    },
    {
      name: "referralEmail",
      type: "email",
      lsKey: "mx_Referrer_Email",
      placeholder: "Your E-mail ID*",
      required: true,
    },
    {
        name: "fullName",
        type: "text",
        lsKey: "FirstName",
        placeholder: "Referral Name*",
        required: true,
    },
    {
        name: "email",
        type: "email",
        lsKey: "EmailAddress",
        placeholder: "Referral E-mail ID*",
        required: true,
    },
    {
        name: "phone",
        type: "phone",
        lsKey: "Phone",
        placeholder: "Referral Contact Number*",
        required: true,
    },
    {
      name: "levelOfStudy",
      type: "select",
      lsKey: "mx_Current_Study_Level",
      placeholder: "Referral's Level of Study",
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
        name: "country",
        type: "country",
        lsKey: "mx_Country",
        placeholder: "Referral Current Country",
        required: true,
    },
    {
        name: "state",
        type: "state",
        lsKey: "mx_State",
        placeholder: "Referral Current State",
        required: true,
    },
    {
      name: "studyPreferredCountry",
      type: "select",
      lsKey: "mx_Preferred_Destination",
      placeholder: "Select Referral's Preferred Country",
      required: true,
      fullWidth: true,
      options: [
        {
          label: "USA",
          value: "USA",
        },

        {
          label: "Europe",
          value: "Europe",
        },

        {
          label: "UK",
          value: "UK",
        },

        {
          label: "Ireland",
          value: "Ireland",
        },

        {
          label: "Canada",
          value: "Canada",
        },

        {
          label: "UAE",
          value: "UAE",
        },

        {
          label: "Australia",
          value: "Australia",
        },

        {
          label: "Others",
          value: "Others",
        },
      ],
    },

    // ✅ CHECKBOX 1
    {
        name: "consent",
        type: "checkbox",
        lsKey: "mx_consent",
        required: true,
        fullWidth: true,
        defaultChecked: true,
        label: "I authorise MetaApply | IE & its representatives to contact me with updates and notifications via Email/SMS/WhatsApp/Call.",
    },

    // ✅ CHECKBOX 2 (WITH LINK)
    {
        name: "terms",
        type: "checkbox",
        lsKey: "mx_Terms",
        required: true,
        fullWidth: true,
        defaultChecked: true,
        label: `I have read and agreed to terms & privacy policy`,
        sendToLSQ: false,
    },
  ],
};