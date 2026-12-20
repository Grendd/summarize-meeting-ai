import { z } from "zod";

export const aiProviderSchema = z.enum(["openai", "openrouter"]);
