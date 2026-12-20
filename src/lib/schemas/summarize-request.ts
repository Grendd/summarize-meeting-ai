import { z } from "zod";
import { aiProviderSchema } from "./ai-provider";

export const summarizeRequestSchema = z.object({
	transcript: z
		.string()
		.trim()
		.min(1, "Введите текст расшифровки.")
		.max(100_000, "Текст не должен превышать 100 000 символов."),
	provider: aiProviderSchema.default("openai"),
});
