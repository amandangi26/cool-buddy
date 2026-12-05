import type { EducationLevel, LearningPreference } from "@/types/profile";

export interface EducationLevelOption {
  value: EducationLevel;
  label: string;
  description: string;
  gradeSuggestions: string[];
}

export const EDUCATION_LEVEL_OPTIONS: EducationLevelOption[] = [
  {
    value: "Middle School",
    label: "Middle School",
    description: "Clear, approachable concepts for grades 6–8.",
    gradeSuggestions: ["Grade 6", "Grade 7", "Grade 8"],
  },
  {
    value: "Secondary School",
    label: "Secondary School",
    description: "Structured foundations and board prep for grades 9–10.",
    gradeSuggestions: ["Grade 9", "Grade 10"],
  },
  {
    value: "Higher Secondary",
    label: "Higher Secondary",
    description: "In-depth subject mastery for grades 11–12 & entrance prep.",
    gradeSuggestions: ["Grade 11", "Grade 12"],
  },
  {
    value: "Undergraduate",
    label: "Undergraduate",
    description: "University-level depth, derivations, and technical clarity.",
    gradeSuggestions: ["1st Year", "2nd Year", "3rd Year", "4th Year"],
  },
  {
    value: "Postgraduate",
    label: "Postgraduate",
    description: "Advanced academic synthesis and research-ready rigor.",
    gradeSuggestions: ["Master's", "Doctoral / PhD"],
  },
  {
    value: "Self-Learning",
    label: "Self-Learning",
    description: "Flexible, self-paced exploration across any topic.",
    gradeSuggestions: ["Beginner", "Intermediate", "Advanced"],
  },
];

export interface LearningPreferenceOption {
  value: LearningPreference;
  label: string;
  description: string;
}

export const LEARNING_PREFERENCE_OPTIONS: LearningPreferenceOption[] = [
  {
    value: "Simple & Visual",
    label: "Simple & Visual",
    description: "Everyday analogies, plain language, and bite-sized takeaways.",
  },
  {
    value: "Step-by-Step",
    label: "Step-by-Step",
    description: "Logical progression broken down one clear step at a time.",
  },
  {
    value: "Example-Based",
    label: "Example-Based",
    description: "Learn through worked examples and real-world applications.",
  },
  {
    value: "Exam-Focused",
    label: "Exam-Focused",
    description: "Key definitions, high-yield concepts, and common mistakes.",
  },
  {
    value: "Detailed Conceptual",
    label: "Detailed Conceptual",
    description: "Deep theoretical foundations and nuanced explanations.",
  },
];

export const PREFERRED_LANGUAGES = [
  "English",
  "Hindi",
  "Spanish",
  "French",
  "German",
  "Bengali",
  "Tamil",
  "Telugu",
  "Marathi",
  "Other",
] as const;

export const SUGGESTED_SUBJECTS = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "Computer Science",
  "History",
  "Geography",
  "Economics",
  "English Literature",
  "Business Studies",
] as const;

export interface QuickActionItem {
  id: string;
  title: string;
  description: string;
  phase: number;
  phaseLabel: string;
  available: boolean;
  href?: string;
}

export const DASHBOARD_QUICK_ACTIONS: QuickActionItem[] = [
  {
    id: "explain-topic",
    title: "Explain a Topic",
    description: "Interactive AI Tutor tailored to your education level and style.",
    phase: 2,
    phaseLabel: "Unlocks in Phase 2",
    available: false,
  },
  {
    id: "generate-notes",
    title: "Generate Notes",
    description: "Turn topics or pasted material into structured revision notes.",
    phase: 3,
    phaseLabel: "Unlocks in Phase 3",
    available: false,
  },
  {
    id: "create-quiz",
    title: "Create a Quiz",
    description: "Practise with validated MCQs and instant mistake explanations.",
    phase: 4,
    phaseLabel: "Unlocks in Phase 4",
    available: false,
  },
  {
    id: "create-flashcards",
    title: "Create Flashcards",
    description: "Build active-recall decks and track what needs practice.",
    phase: 5,
    phaseLabel: "Unlocks in Phase 5",
    available: false,
  },
  {
    id: "plan-study",
    title: "Plan Study Session",
    description: "Organise study tasks, priorities, and focus timer sessions.",
    phase: 6,
    phaseLabel: "Unlocks in Phase 6",
    available: false,
  },
];

export const LEARNING_CYCLE_STEPS = [
  { step: 1, title: "Understand", description: "Learn concepts through tailored AI explanations." },
  { step: 2, title: "Organise", description: "Convert topics into structured revision notes." },
  { step: 3, title: "Practise", description: "Test knowledge with level-appropriate quizzes." },
  { step: 4, title: "Revise", description: "Reinforce memory using active-recall flashcards." },
  { step: 5, title: "Plan", description: "Schedule study goals and focused sessions." },
  { step: 6, title: "Improve", description: "Spot weak areas from real practice history." },
] as const;
