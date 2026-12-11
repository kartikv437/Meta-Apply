import { FormSchema } from "@/components/forms/DynamicLeadForm";

export const countryGuideFields: FormSchema = {
  formId: "country-guide",
  submitLabel: "Download Guide",
  fields: [
    {
      name: "fullName",
      type: "text",
      lsKey: "FirstName",
      placeholder: "Enter Full Name*",
      required: true,
    },
    {
      name: "email",
      type: "email",
      lsKey: "EmailAddress",
      placeholder: "Enter Email ID*",
      required: true,
    },
    {
      name: "phone",
      type: "phone",
      lsKey: "Phone",
      placeholder: "Phone Number*",
      required: true,
    },
  ],
};