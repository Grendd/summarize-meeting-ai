import MeetingAIClient from "./meeting-ai-client";
import { getAvailableProviders } from "@/lib/server/ai-providers";

export const dynamic = "force-dynamic";

export default function Home() {
	return <MeetingAIClient availableProviders={getAvailableProviders()} />;
}
