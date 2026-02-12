import { z } from "zod";
import { calculateLayeringOrder } from "@/server/kemi/layering";

const BodySchema = z.object({
  productIds: z.array(z.string()).min(1),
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

  const result = calculateLayeringOrder(parsed.data);
  return Response.json(result);
}
