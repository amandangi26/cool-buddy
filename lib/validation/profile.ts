import { z } from "zod";
import { EDUCATION_LEVELS, LEARNING_PREFERENCES } from "@/types/profile";

function normalizeOptionalText(value: unknown, maxLength: number): string | null | undefined {
  if (value === undefined) return undefined;
  if (value === null) return null;
  if (typeof value !== "string") return value as string;
  const trimmed = value.trim();
  if (trimmed.length === 0) return null;
  return trimmed.slice(0, maxLength);
}

export const subjectItemSchema = z
  .string()
  .trim()
  .min(1, "Subject name cannot be empty.")
  .max(48, "Subject name must be 48 characters or fewer.");

export const profileUpdateSchema = z
  .object({
    displayName: z
      .union([z.string().trim().max(60, "Display name must be 60 characters or fewer."), z.null()])
      .optional()
      .transform((val) => normalizeOptionalText(val, 60)),
    educationLevel: z.enum(EDUCATION_LEVELS, {
      errorMap: () => ({ message: "Please choose a valid education level." }),
    }),
    grade: z
      .union([z.string().trim().max(40, "Class or grade must be 40 characters or fewer."), z.null()])
      .optional()
      .transform((val) => normalizeOptionalText(val, 40)),
    preferredLanguage: z
      .string()
      .trim()
      .min(2, "Please select a preferred language.")
      .max(40, "Preferred language must be 40 characters or fewer."),
    subjects: z
      .array(subjectItemSchema)
      .max(15, "You can select up to 15 subjects.")
      .default([])
      .transform((items) => {
        const seen = new Set<string>();
        const unique: string[] = [];
        for (const item of items) {
          const normalized = item.trim();
          const key = normalized.toLowerCase();
          if (normalized && !seen.has(key)) {
            seen.add(key);
            unique.push(normalized);
          }
        }
        return unique;
      }),
    learningPreference: z
      .enum(LEARNING_PREFERENCES, {
        errorMap: () => ({ message: "Please choose a valid learning preference." }),
      })
      .default("Step-by-Step"),
    onboardingCompleted: z.boolean().optional().default(true),
  })
  .strict();

export type ProfileUpdateInput = z.infer<typeof profileUpdateSchema>;

export const storedProfileSchema = z.object({
  id: z.string().min(1).max(128),
  displayName: z.string().max(60).nullable(),
  educationLevel: z.enum(EDUCATION_LEVELS),
  grade: z.string().max(40).nullable(),
  preferredLanguage: z.string().min(2).max(40),
  subjects: z.array(subjectItemSchema).max(15),
  learningPreference: z.enum(LEARNING_PREFERENCES),
  onboardingCompleted: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
});
