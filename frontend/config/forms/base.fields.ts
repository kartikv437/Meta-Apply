import { FormField } from "@/components/forms/DynamicLeadForm";

export const baseFields: FormField[] = [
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
    {
        name: "country",
        type: "country",
        lsKey: "mx_Country",
        placeholder: "Select Country*",
        required: true,
    },
    {
        name: "state",
        type: "state",
        lsKey: "mx_State",
        placeholder: "Select State*",
        required: true,
    },
    {
        name: "message",
        type: "textarea",
        lsKey: "notes",
        placeholder: "Enter Message (Optional)",
        required: false,
    },
    // ✅ CHECKBOX 1
    {
        name: "consent",
        type: "checkbox",
        lsKey: "mx_consent",
        required: true,
        defaultChecked: true,
        label: "I authorise MetaApply | IE & its representatives to contact me with updates and notifications via Email/SMS/WhatsApp/Call.",
    },

    // ✅ CHECKBOX 2 (WITH LINK)
    {
        name: "terms",
        type: "checkbox",
        lsKey: "mx_Terms",
        required: true,
        defaultChecked: true,
        label: `I have read and agreed to terms & privacy policy`,
        sendToLSQ: false,
    },
];


export const studentAmbassadorBaseFields: FormField[] = [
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
    {
        name: "country",
        type: "country",
        lsKey: "mx_Country",
        placeholder: "Select Country*",
        required: true,
    },
    {
        name: "state",
        type: "state",
        lsKey: "mx_State",
        placeholder: "Select State*",
        required: true,
    },

    {
        name: 'college',
        type: 'text',
        lsKey: 'mx_College_or_University',
        placeholder: 'College/University*',
        required: true,
    },

    {
        name: 'year',
        type: 'select',
        lsKey: 'mx_Year_of_Study',
        placeholder: 'Year of Study*',
        required: true,

        options: [
            { label: '2020', value: '2020' },
            { label: '2021', value: '2021' },
            { label: '2022', value: '2022' },
            { label: '2023', value: '2023' },
            { label: '2024', value: '2024' },
            { label: '2025', value: '202' },
            { label: '2026', value: '2026' },
            { label: '2027', value: '2027' },
            { label: '2028', value: '2028' },
            { label: '2029', value: '2029' },
            { label: '2030', value: '2030' },
        ],
    },

    {
        name: 'linkedin',
        type: 'text',
        lsKey: 'mx_LinkedIn_or_Instagram_URL',
        placeholder: 'LinkedIn / Instagram URL',
        required: false,
    },

    {
        name: "message",
        type: "textarea",
        lsKey: "notes",
        placeholder: "Enter Message (Optional)",
        required: false,
    },
    // ✅ CHECKBOX 1
    {
        name: "consent",
        type: "checkbox",
        lsKey: "mx_consent",
        required: true,
        defaultChecked: true,
        label: "I authorise MetaApply | IE & its representatives to contact me with updates and notifications via Email/SMS/WhatsApp/Call.",
    },

    // ✅ CHECKBOX 2 (WITH LINK)
    {
        name: "terms",
        type: "checkbox",
        lsKey: "mx_Terms",
        required: true,
        defaultChecked: true,
        label: `I have read and agreed to terms & privacy policy`,
        sendToLSQ: false,
    },
]

export const contactUsBaseFields: FormField[] = [
    {
        name: 'year',
        type: 'select',
        lsKey: 'mx_Enquiry_By',
        placeholder: 'Enquire By*',
        required: true,
        options: [
            { label: 'Student', value: 'Student' },
            { label: 'Student Recruitment Partner', value: 'Student Recruitment Partner' },
            { label: 'University', value: 'University' },
            { label: 'Franchise', value: 'Franchise' },
            { label: 'Other', value: 'Other' },
        ],
    },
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
    {
        name: "country",
        type: "country",
        lsKey: "mx_Country",
        placeholder: "Select Country*",
        required: true,
    },
    {
        name: "state",
        type: "state",
        lsKey: "mx_State",
        placeholder: "Select State*",
        required: true,
    },
     {
        name: 'message',
        type: 'textarea',
        lsKey: 'notes',
        placeholder: "Enter Message (Optional)",
        required: false,
    },
    {
        name: 'consent',
        type: 'checkbox',
        lsKey: 'mx_consent',
        required: true,
        defaultChecked: true,
        label:
            'I authorise MetaApply IE & its representatives to contact me with updates and notifications via Email/SMS/WhatsApp/Call.',
    },

    {
        name: 'terms',
        type: 'checkbox',
        lsKey: 'mx_terms',
        required: true,
        defaultChecked: true,
        label: 'I have read and agreed to terms & privacy policy',
        sendToLSQ: false,
    },
]