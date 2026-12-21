import "server-only";

import OpenAI from "openai";
import type { AIProvider } from "@/lib/types/ai-provider";

type ProviderConfig = {
	apiKey: string;
	model: string;
};

export class ProviderConfigurationError extends Error {
	constructor(provider: AIProvider) {
		const variables =
			provider === "openrouter"
				? "OPENROUTER_API_KEY и OPENROUTER_MODEL"
				: "OPENAI_API_KEY и OPENAI_MODEL";
		super(`Укажите ${variables} в .env.local.`);
		this.name = "ProviderConfigurationError";
	}
}

function hasConfiguredValue(value: string | undefined): value is string {
	const normalized = value?.trim();
	return Boolean(normalized && !/^(your_|ваш_)/i.test(normalized));
}

function readProviderConfig(provider: AIProvider): ProviderConfig | null {
	const config =
		provider === "openrouter"
			? {
				apiKey: process.env.OPENROUTER_API_KEY,
				model: process.env.OPENROUTER_MODEL,
			}
			: {
				apiKey: process.env.OPENAI_API_KEY,
				model: process.env.OPENAI_MODEL,
			};

	if (
		!hasConfiguredValue(config.apiKey) ||
		!hasConfiguredValue(config.model)
	) {
		return null;
	}

	return { apiKey: config.apiKey, model: config.model };
}

export function getAvailableProviders(): AIProvider[] {
	return (["openai", "openrouter"] as const).filter(
		(provider) => readProviderConfig(provider) !== null,
	);
}

export function createProviderClient(provider: AIProvider) {
	const config = readProviderConfig(provider);
	if (!config) {
		throw new ProviderConfigurationError(provider);
	}

	const client = new OpenAI({
		apiKey: config.apiKey,
		timeout: 30_000,
		maxRetries: 2,
		...(provider === "openrouter"
			? { baseURL: "https://openrouter.ai/api/v1" }
			: {}),
	});

	return { client, model: config.model };
}
