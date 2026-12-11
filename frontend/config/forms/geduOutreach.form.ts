import { FormSchema } from "@/components/forms/DynamicLeadForm";

export const geduOutreachForm: FormSchema = {
  formId: "gedu-outreach",

  submitLabel: "Fill Student Details",

  extraPayload: {
    mx_Marketing_Pages: "Gedu event Outreach",
    Source: "Gedu event Outreach",
    SearchBy: "Phone",
  },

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
      placeholder: "Email Address*",
      required: true,
    },

    {
      name: "phone",
      type: "phone",
      lsKey: "Phone",
      placeholder: "Phone Number*",
      required: true,
    },

    {
      name: "country",
      type: "country",
      lsKey: "mx_Country",
      placeholder: "Country of Residence*",
      required: true,
    },

    {
      name: "studyPreferredCountry",
      type: "select",
      lsKey: "mx_Study_Preferred_Country",
      placeholder: "Preferred Study Destination*",
      required: true,
      options: [
        {
          label: "United Kingdom of Great Britain and Northern Ireland",
          value: "United Kingdom of Great Britain and Northern Ireland",
        },
        {
          label: "Turkey",
          value: "Turkey",
        },
        {
          label: "United States of America",
          value: "United States of America",
        },
        {
          label: "Albania",
          value: "Albania",
        },
        {
          label: "Canada",
          value: "Canada",
        },
        {
          label: "United Arab Emirates",
          value: "United Arab Emirates",
        },
        {
          label: "Singapore",
          value: "Singapore",
        },
        {
          label: "Poland",
          value: "Poland",
        },
        {
          label: "New Zealand",
          value: "New Zealand",
        },
        {
          label: "Ireland",
          value: "Ireland",
        },
        {
          label: "Germany",
          value: "Germany",
        },
        {
          label: "France",
          value: "France",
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
          label: "Australia",
          value: "Australia",
        },
        {
          label: "Georgia",
          value: "Georgia",
        },
        {
          label: "Malta",
          value: "Malta",
        },
        {
          label: "Anguilla",
          value: "Anguilla",
        },
        {
          label: "Malaysia",
          value: "Malaysia",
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
          label: "Others",
          value: "Others",
        },
      ],
    },

    {
      name: "otherDestination",
      type: "text",
      lsKey: "mx_Study_Preferred_Country",
      placeholder: "Please Specify",
      required: true,
      fullWidth: false,

      showWhen: {
        field: "studyPreferredCountry",
        value: "Others",
      },
    },

    {
      name: "course",
      type: "select",
      lsKey: "mx_Intended_Course_of_Study",
      placeholder: "Intended Course of Study*",
      required: true,
      options: [
        {
          label: "STEM course",
          value: "STEM course",
        },
        {
          label: "Business & Management",
          value: "Business & Management",
        },
        {
          label: "Medicine/MBBS",
          value: "Medicine/MBBS",
        },
        {
          label: "Arts & Humanities",
          value: "Arts & Humanities",
        },
        {
          label: "IT/Computer Science",
          value: "IT/Computer Science",
        },
        {
          label: "Others",
          value: "Others",
        },
      ],
    },

    {
      name: "education",
      type: "select",
      lsKey: "mx_Current_Level_of_Education",
      placeholder: "Current Level of Education*",
      required: true,
      options: [
        {
          label: "Secondary education",
          value: "Secondary education",
        },
        {
          label: "Senior secondary education",
          value: "Senior secondary education",
        },
        {
          label: "Undergraduate",
          value: "Undergraduate",
        },
        {
          label: "Masters",
          value: "Masters",
        },
        {
          label: "Others",
          value: "Others",
        },
      ],
    },

    {
      name: "intake",
      type: "select",
      lsKey: "mx_Preferred_Start_Date_or_Intake",
      placeholder: "Preferred Intake*",
      required: true,
      options: [
        {
          label: "September 2026",
          value: "September 2026",
        },
        {
          label: "January 2027",
          value: "January 2027",
        },
        {
          label: "September 2027",
          value: "September 2027",
        },
      ],
    },

    {
      name: "budget",
      type: "budget",
      lsKey: "mx_Budget_for_tuition_fee",
      placeholder: "Budget For Tuition Fee*",
      required: true,
    },

    {
      name: "englishProficiency",
      type: "select",
      lsKey: "mx_English_Proficiency_Level",
      placeholder: "English Proficiency Level*",
      required: true,
      options: [
        {
          label: "IELTS/TOEFL/PTE/etc",
          value: "IELTS/TOEFL/PTE/etc",
        },
        {
          label: "Awaiting results",
          value: "Awaiting results",
        },
        {
          label: "Not attempted yet but preparing",
          value: "Not attempted yet but preparing",
        },
        {
          label: "No plans to give test",
          value: "No plans to give test",
        },
      ],
    },

    {
      name: "message",
      type: "textarea",
      lsKey: "Notes",
      placeholder: "Message",
      fullWidth: true,
      //   rows: 4,
    },

    {
      name: "consent",
      type: "checkbox",
      lsKey: "mx_consent",
      required: true,
      fullWidth: true,
      defaultChecked: true,
      label:
        "I authorise MetaApply | IE & its representatives to contact me with updates and notifications via Email/SMS/WhatsApp/Call.",
    },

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
