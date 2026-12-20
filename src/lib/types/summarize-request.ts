import type { z } from "zod";
import type { summarizeRequestSchema } from "@/lib/schemas/summarize-request";

export type SummarizeRequest = z.infer<typeof summarizeRequestSchema>;
