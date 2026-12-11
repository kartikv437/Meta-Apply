import { FormSchema } from "@/components/forms/DynamicLeadForm";
import { baseFields } from "./base.fields";

export const RecruitmentPartner: FormSchema = {
  formId: "recruitment-form",

  submitLabel: "Enquire Now",

  extraPayload: {
    mx_Program_Products: "Recruitment Partner",
    mx_Marketing_Pages: "Recruitment Partner page",
  },

  fields: [
    baseFields[0],
    baseFields[1],
    baseFields[2],

    {
      name: "business",

      type: "text",

      lsKey: "mx_Name_Of_The_Business",

      placeholder: "Enter Name Of The Business*",

      required: true,
    },

    {
      name: "designation",

      type: "text",

      lsKey: "mx_Designations",

      placeholder: "Enter Designation*",

      required: true,
    },

    ...baseFields.slice(3),
  ],
};