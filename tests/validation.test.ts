import { describe, expect, it } from "vitest";
import { profileUpdateSchema } from "@/lib/validation/profile";

describe("profileUpdateSchema", () => {
  it("accepts a complete valid student profile and deduplicates subjects", () => {
    const result = profileUpdateSchema.safeParse({
      displayName: "  Aarav  ",
      educationLevel: "Higher Secondary",
      grade: "Grade 12",
      preferredLanguage: "English",
      subjects: ["Mathematics", "mathematics", "Physics", "  Chemistry  "],
      learningPreference: "Exam-Focused",
      onboardingCompleted: true,
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.displayName).toBe("Aarav");
      expect(result.data.subjects).toEqual(["Mathematics", "Physics", "Chemistry"]);
    }
  });

  it("allows skipping optional fields such as displayName, grade, and subjects", () => {
    const result = profileUpdateSchema.safeParse({
      displayName: "   ",
      educationLevel: "Self-Learning",
      grade: "",
      preferredLanguage: "Hindi",
      subjects: [],
      learningPreference: "Simple & Visual",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.displayName).toBeNull();
      expect(result.data.grade).toBeNull();
      expect(result.data.subjects).toEqual([]);
      expect(result.data.onboardingCompleted).toBe(true);
    }
  });

  it("rejects invalid education levels and extra unknown fields", () => {
    const invalidLevel = profileUpdateSchema.safeParse({
      educationLevel: "Kindergarten",
      preferredLanguage: "English",
      learningPreference: "Step-by-Step",
    });
    expect(invalidLevel.success).toBe(false);

    const extraUserId = profileUpdateSchema.safeParse({
      id: "spoofed-user-id",
      educationLevel: "Undergraduate",
      preferredLanguage: "English",
      learningPreference: "Step-by-Step",
    });
    expect(extraUserId.success).toBe(false);
  });

  it("rejects excessively long display names and more than 15 subjects", () => {
    const longName = profileUpdateSchema.safeParse({
      displayName: "A".repeat(65),
      educationLevel: "Secondary School",
      preferredLanguage: "English",
      learningPreference: "Step-by-Step",
    });
    expect(longName.success).toBe(false);

    const tooManySubjects = profileUpdateSchema.safeParse({
      educationLevel: "Secondary School",
      preferredLanguage: "English",
      learningPreference: "Step-by-Step",
      subjects: Array.from({ length: 16 }, (_, idx) => `Subject ${idx + 1}`),
    });
    expect(tooManySubjects.success).toBe(false);
  });
});
