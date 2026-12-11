import { baseFields } from "./base.fields";

interface FormField {
  name: string;
  type:
    | "text"
    | "email"
    | "phone"
    | "select"
    | "multiselect"
    | "textarea"
    | "country"
    | "state"
    | "checkbox"
    | "budget";
  lsKey: string;
  placeholder?: string;
  required?: boolean;
  options?: { label: string; value: string }[];
  fullWidth?: boolean;
  sendToLSQ?: boolean;
  label?: string;
}

interface FormSchema {
  formId: string;
  submitLabel?: string;
  fields: FormField[];
  extraPayload?: Record<string, string>;
}

export const testPrepQuizForm: FormSchema = {
  formId: "testprep-quiz-form",
  submitLabel: "Test Your English Level",

  extraPayload: {
    mx_Program_Products: "Test Prep",
    mx_Marketing_Pages: "Testprep Quiz Page",
  },

  fields: [
    baseFields[0],
    baseFields[1],

    {
      name: "studyLevel",

      type: "select",

      lsKey: "mx_Study_Level",

      placeholder: "Select Your Study Level*",

      required: true,

      options: [
        { label: "9th Standard", value: "9th Standard" },
        { label: "10th Standard", value: "10th Standard" },
        { label: "11th Standard", value: "11th Standard" },
        { label: "12th Standard", value: "12th Standard" },
        { label: "Undergraduate", value: "Undergraduate" },
        { label: "Postgraduate", value: "Postgraduate" },
        { label: "Masters", value: "Masters" },
      ],
    },

    baseFields[2],
    baseFields[3],
    baseFields[4],

    {
      name: "preferredTest",

      type: "multiselect",

      lsKey: "mx_Preferred_Test",

      placeholder: "Preferred Test (Select Multiple)*",

      required: true,

      fullWidth: true,

      options: [
        { label: "IELTS", value: "IELTS" },
        { label: "TOEFL", value: "TOEFL" },
        { label: "SAT", value: "SAT" },
        { label: "AP", value: "AP" },
        { label: "dMAT", value: "dMAT" },
        { label: "GRE", value: "GRE" },
        { label: "GMAT", value: "GMAT" },
        { label: "PTE", value: "PTE" },
        { label: "Duolingo", value: "Duolingo" },
      ],
    },

    ...baseFields.slice(8),
  ],
};

// ─────────────────────────────────────────────────────────────────────────
// Quiz questions — 20 static questions, same content as the original plugin
// ─────────────────────────────────────────────────────────────────────────

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
}

export const testPrepQuizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "The rooms in the hostel have coin-operated ___________________",
    options: ["gas stoves", "gas meters", "gas bottles", "meters"],
    correctAnswer: "gas meters",
  },
  {
    id: 2,
    question: "Can I borrow a needle and _______",
    options: ["roll", "reel", "thread", "nylon"],
    correctAnswer: "thread",
  },
  {
    id: 3,
    question: "Their account books won't ___ up to a thorough examination.",
    options: ["keep", "hold", "look", "stand"],
    correctAnswer: "stand",
  },
  {
    id: 4,
    question: "___ hearing the result, she felt very relieved.",
    options: ["as", "in", "for", "on"],
    correctAnswer: "on",
  },
  {
    id: 5,
    question: "Could you put me ___ if I come for the weekend?",
    options: ["in", "by", "over", "up"],
    correctAnswer: "in",
  },
  {
    id: 6,
    question: "You ___ better go now.",
    options: ["did", "had", "are", "should"],
    correctAnswer: "should",
  },
  {
    id: 7,
    question: "Richard was ___ of himself for losing his temper so badly.",
    options: ["sorry", "ashamed", "guilty", "disappointed"],
    correctAnswer: "ashamed",
  },
  {
    id: 8,
    question: "There was a __________ of laughter from the next room.",
    options: ["roar", "row", "burst", "stroke"],
    correctAnswer: "burst",
  },
  {
    id: 9,
    question: "The choir does sing rather___. Doesn't it?",
    options: ["splendid", "ugly", "loudly", "rich"],
    correctAnswer: "splendid",
  },
  {
    id: 10,
    question:
      "You drove across without stopping! Excuse me, but I had the right _____ way.",
    options: ["to", "of", "for", "in"],
    correctAnswer: "to",
  },
  {
    id: 11,
    question: "Who was ____ the plan to modernize the library?",
    options: ["inside", "below", "behind", "under"],
    correctAnswer: "behind",
  },
  {
    id: 12,
    question: "Forgive me ___. But are you married?",
    options: ["for asking", "to ask", "that I ask", "my asking"],
    correctAnswer: "for asking",
  },
  {
    id: 13,
    question: "But Andrew. I'm your friend ___?",
    options: ["haven't I", "Isn't I", "aren't I", "it's true"],
    correctAnswer: "aren't I",
  },
  {
    id: 14,
    question: "Belinda usually _____ in getting her way.",
    options: ["succeeded", "managed", "achieved", "realized"],
    correctAnswer: "managed",
  },
  {
    id: 15,
    question: "_______________, I would have rung you earlier.",
    options: ["would I know", "if I knew", "had I known", "did I know"],
    correctAnswer: "if I knew",
  },
  {
    id: 16,
    question: "Oh! I am sorry. He _____________ to her.",
    options: ["cried", "apologized", "asked", "said"],
    correctAnswer: "apologized",
  },
  {
    id: 17,
    question: "Let's meet again next year, ___________?",
    options: ["do we", "shall we", "are we", "isn't it"],
    correctAnswer: "shall we",
  },
  {
    id: 18,
    question: "We have many different ____________on the shelves, Madam.",
    options: ["toothbrush", "teeth-brushes", "tooth's brushes", "toothbrushes"],
    correctAnswer: "toothbrushes",
  },
  {
    id: 19,
    question: "______________ collecting nectar and pollen from flowers.",
    options: [
      "bumblebees are the busy",
      "busy bumblebees are",
      "being busy bumblebees",
      "bumblebees are busy",
    ],
    correctAnswer: "bumblebees are busy",
  },
  {
    id: 20,
    question:
      "Mono Lake, ____ in the Inyo National Forest, is at least 760,000 years old, making it one of the oldest lakes in North America.",
    options: ["it is located", "located", "is located", "which located"],
    correctAnswer: "is located",
  },
];

// ─────────────────────────────────────────────────────────────────────────
// Static metadata used when building the final LSQ payload after quiz submit
// ─────────────────────────────────────────────────────────────────────────

export const testPrepQuizMeta = {
  totalQuestions: testPrepQuizQuestions.length,
  program: "Test Prep",
  marketingPage: "Testprep Quiz Page",
  resultAttributeKey: "mx_Quiz_Result",
  levelAttributeKey: "mx_Quiz_Level",
};