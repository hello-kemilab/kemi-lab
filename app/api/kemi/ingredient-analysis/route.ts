import { z } from "zod";

import { analyzeIngredients } from "@/src/services/core/analyzer";

const BodySchema = z.object({
  ingredients: z.array(z.string()).min(1),
});

export async function POST(req: Request) {
  const json = await req.json().catch(() => null);
  const parsed = BodySchema.safeParse(json);
  if (!parsed.success) {
    return Response.json(
      { error: "Invalid request body", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const result = await analyzeIngredients(parsed.data);
  return Response.json(result);
}

