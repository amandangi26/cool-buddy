export const EDUCATION_LEVELS = [
  "Middle School",
  "Secondary School",
  "Higher Secondary",
  "Undergraduate",
  "Postgraduate",
  "Self-Learning",
] as const;

export type EducationLevel = (typeof EDUCATION_LEVELS)[number];

export const LEARNING_PREFERENCES = [
  "Simple & Visual",
  "Step-by-Step",
  "Example-Based",
  "Exam-Focused",
  "Detailed Conceptual",
] as const;

export type LearningPreference = (typeof LEARNING_PREFERENCES)[number];

export type PersistenceMode = "supabase" | "guest";

export interface StudentProfile {
  id: string;
  displayName: string | null;
  educationLevel: EducationLevel;
  grade: string | null;
  preferredLanguage: string;
  subjects: string[];
  learningPreference: LearningPreference;
  onboardingCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProfileApiResponse {
  profile: StudentProfile | null;
  mode: PersistenceMode;
  onboarded: boolean;
  supabaseConfigured: boolean;
}

export interface ApiErrorPayload {
  error: {
    code: string;
    message: string;
    requestId: string;
    details?: Record<string, string[]>;
  };
}
