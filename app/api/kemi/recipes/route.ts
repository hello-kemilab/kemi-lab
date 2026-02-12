import { z } from "zod";
import { listRecipes, getRecipeById } from "@/server/kemi/recipes";

export async function GET() {
  const recipes = listRecipes();
  return Response.json(recipes);
}

const BodySchema = z.object({
  id: z.string().min(1),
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

  const recipe = getRecipeById(parsed.data.id);
  if (!recipe) {
    return Response.json({ error: "Recipe not found" }, { status: 404 });
  }
  return Response.json(recipe);
}
