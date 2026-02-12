import { z } from "zod";

import { calculateQuizScore } from "@/src/services/core/analyzer";

const BodySchema = z.object({
  answers: z.record(z.string(), z.union([z.string(), z.number(), z.boolean(), z.null()])),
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

  const result = await calculateQuizScore(parsed.data.answers);
  return Response.json(result);
}

