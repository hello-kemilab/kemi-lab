import { z } from "zod";
import { checkChemistry } from "@/server/kemi/chemiCheck";

const BodySchema = z.object({
  ingredientA: z.string().min(1),
  ingredientB: z.string().min(1),
});

export async function POST(req: Request) {
  const json = await req.json().catch(() => null);
  const parsed = BodySchema.safeParse(json);
  if (!parsed.success) {
    return Response.json(
      { error: "Invalid request body", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const result = checkChemistry(parsed.data);
  return Response.json(result);
}
