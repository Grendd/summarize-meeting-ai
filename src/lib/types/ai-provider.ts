import type { z } from "zod";
import type { aiProviderSchema } from "@/lib/schemas/ai-provider";

export type AIProvider = z.infer<typeof aiProviderSchema>;
