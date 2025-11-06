import OpenAI from "openai";
import { env } from "~/env";

export const openai = new OpenAI({
	apiKey: env.OPENAI_API_KEY,
});

export async function generateWelcomeMessage(selections: {
	role?: string;
	experience?: string;
	goals?: string[];
	interests?: string[];
}) {
	try {
		const completion = await openai.chat.completions.create({
			model: "gpt-4o",
			messages: [
				{
					role: "system",
					content: `You are a helpful AI assistant that creates personalized welcome messages for new users.
Your task is to analyze their onboarding selections and create a warm, professional welcome message.
The message should be encouraging, acknowledge their specific selections, and help them feel excited about their journey.
Keep the message concise (2-3 short paragraphs) and professionally friendly.`,
				},
				{
					role: "user",
					content: `Create a personalized welcome message for a user with these selections:
<selections>
${selections.role ? `<role>${selections.role}</role>` : ""}
${selections.experience ? `<experience>${selections.experience}</experience>` : ""}
${selections.goals && selections.goals.length > 0 ? `<goals>${selections.goals.join(", ")}</goals>` : ""}
${selections.interests && selections.interests.length > 0 ? `<interests>${selections.interests.join(", ")}</interests>` : ""}
</selections>`,
				},
			],
			temperature: 0.7,
			max_tokens: 300,
		});

		return completion.choices[0]?.message?.content ?? "Welcome! We're excited to have you on board.";
	} catch (error) {
		console.error("Error generating welcome message:", error);
		return "Welcome! We're excited to have you on board.";
	}
}
