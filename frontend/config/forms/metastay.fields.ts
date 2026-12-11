import { FormSchema } from "@/components/forms/DynamicLeadForm";
import { baseFields } from "./base.fields";

export const metastayForm: FormSchema = {
  formId: "metastay-form",

  submitLabel: "Enquire Now",

  extraPayload: {
    mx_Program_Products: "Study Abroad",
    mx_Marketing_Pages: "MetaStay page",
  },

  fields: [
    {
      name: "enquiryBy",

      type: "select",

      lsKey: "mx_Metastay_Enquire_By",

      placeholder: "Enquiry By*",

      required: true,

      options: [
        {
          label: "Student",
          value: "Student",
        },

        {
          label: "Agent/Recruitment Partner",
          value: "Agent/Recruitment Partner",
        },

        {
          label: "Other",
          value: "Other",
        },
      ],
    },

    ...baseFields,
  ],
};