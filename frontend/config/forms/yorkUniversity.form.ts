import { FormSchema } from "@/components/forms/DynamicLeadForm";
import { baseFields } from "./base.fields";

export const yorkUniversityForm: FormSchema = {
  formId: "york-university-form",

  redirectUrl: '/lp/university-of-york-greece-thankyou',

  submitLabel: "Apply Now",

  fixedCountryId: 101,

  fixedPhoneCode: true,

  extraPayload: {
    mx_Program_Products: "",
    mx_Country: "India",
  },

  fields: [
    baseFields[0],
    baseFields[1],
    baseFields[2],
    baseFields[3],
    baseFields[4],

    {
      name: "programme",

      type: "select",

      lsKey: "mx_Programme_Interested",

      placeholder: "Programme Interested*",

      required: true,

      options: [
        {
          label: "Business Studies (Accounting & Finance) — BA (Hons)",
          value: "Business Studies (Accounting & Finance) — BA (Hons)",
        },
        {
          label: "Business Studies (Management) — BA (Hons)",
          value: "Business Studies (Management) — BA (Hons)",
        },
        {
          label: "Business Studies (Marketing) — BA (Hons)",
          value: "Business Studies (Marketing) — BA (Hons)",
        },
        {
          label:
            "Business Studies (Hotel & Hospitality Management) — BA (Hons)",
          value:
            "Business Studies (Hotel & Hospitality Management) — BA (Hons)",
        },
        {
          label: "Computer Science (General) — BSc (Hons)",
          value: "Computer Science (General) — BSc (Hons)",
        },
        {
          label: "CS – Artificial Intelligence & Data Science — BSc (Hons)",
          value: "CS – Artificial Intelligence & Data Science — BSc (Hons)",
        },
        {
          label: "CS – Business Informatics — BSc (Hons)",
          value: "CS – Business Informatics — BSc (Hons)",
        },
        {
          label: "CS – Web Technologies — BSc (Hons)",
          value: "CS – Web Technologies — BSc (Hons)",
        },
        { label: "Psychology — BSc", value: "Psychology — BSc" },
        {
          label: "Communication & Digital Media — BA (Hons)",
          value: "Communication & Digital Media — BA (Hons)",
        },
        {
          label: "English Language, Linguistics & Literature — BA (Hons)",
          value: "English Language, Linguistics & Literature — BA (Hons)",
        },
        {
          label: "Business Analytics & Decision Sciences — MSc",
          value: "Business Analytics & Decision Sciences — MSc",
        },
        {
          label: "Finance & Risk Management — MSc",
          value: "Finance & Risk Management — MSc",
        },
        {
          label: "Digital Marketing & Social Media — MA",
          value: "Digital Marketing & Social Media — MA",
        },
        {
          label: "Marketing, Advertising and Public Relations — MA",
          value: "Marketing, Advertising and Public Relations — MA",
        },
        { label: "Neuromarketing — MSc", value: "Neuromarketing — MSc" },
        { label: "AI & Data Science — MSc", value: "AI & Data Science — MSc" },
        {
          label: "Web & Mobile Development — MSc",
          value: "Web & Mobile Development — MSc",
        },
        {
          label: "Clinical Psychology — MSc",
          value: "Clinical Psychology — MSc",
        },
        {
          label: "Clinical Neuropsychology — MA",
          value: "Clinical Neuropsychology — MA",
        },
        {
          label: "Counselling and Psychotherapy — MSc",
          value: "Counselling and Psychotherapy — MSc",
        },
        {
          label: "Applied Linguistics with TESOL — MA",
          value: "Applied Linguistics with TESOL — MA",
        },
        {
          label: "European & International Business Law — LLM",
          value: "European & International Business Law — LLM",
        },
      ],
    },

    ...baseFields.slice(6),
  ],
};
