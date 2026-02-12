"use server";

import { z } from "zod";

import { analyzeIngredients, calculateQuizScore } from "@/src/services/core/analyzer";

const AnalyzeIngredientsInputSchema = z.object({
  ingredients: z.array(z.string()).min(1),
});

export async function analyzeIngredientsAction(input: unknown) {
  const parsed = AnalyzeIngredientsInputSchema.safeParse(input);
  if (!parsed.success) {
    throw new Error("Invalid input for analyzeIngredientsAction");
  }
  return analyzeIngredients(parsed.data);
}

const QuizScoreInputSchema = z.object({
  answers: z.record(z.string(), z.union([z.string(), z.number(), z.boolean(), z.null()])),
});

export async function calculateSkinQuizScoreAction(input: unknown) {
  const parsed = QuizScoreInputSchema.safeParse(input);
  if (!parsed.success) {
    throw new Error("Invalid input for calculateSkinQuizScoreAction");
  }
  return calculateQuizScore(parsed.data.answers);
}

