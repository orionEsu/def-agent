import "dotenv/config"; // ← Must be the very first import!
import { Mastra } from "@mastra/core/mastra";
import { PinoLogger } from "@mastra/loggers";
import { LibSQLStore } from "@mastra/libsql";
import { weatherWorkflow } from "./workflows/weather-workflow";
import { weatherAgent } from "./agents/weather-agent";
import {
	toolCallAppropriatenessScorer,
	completenessScorer,
	translationScorer,
} from "./scorers/weather-scorer";
import { githubAgent } from "./agents/github-agent";
import { codeHelperAgent } from "./agents/code-helper-agent";
import express, { response } from "express";
import { a2aAgentRoute } from "./routes/a2a-route";

export const mastra = new Mastra({
	workflows: { weatherWorkflow },
	agents: { weatherAgent, githubAgent, codeHelperAgent },
	scorers: {
		toolCallAppropriatenessScorer,
		completenessScorer,
		translationScorer,
	},
	server: { apiRoutes: [a2aAgentRoute] },
	storage: new LibSQLStore({
		// stores observability, scores, ... into memory storage, if it needs to persist, change to file:../mastra.db
		url: ":memory:",
	}),
	logger: new PinoLogger({
		name: "Mastra",
		level: "info",
	}),
	telemetry: {
		// Telemetry is deprecated and will be removed in the Nov 4th release
		enabled: false,
	},
	observability: {
		// Enables DefaultExporter and CloudExporter for AI tracing
		default: { enabled: true },
	},
});

// const app = express();
// app.use(express.json());

// app.get("/", (req, res) => {
// 	res.json({
// 		status: "ok",
// 		agent: "Express Code Helper",
// 		message: "Agent is running",
// 	});
// });

// app.post("/a2a/agent/codeHelper", async (req, res) => {
// 	try {
// 		const { message } = req?.body;

// 		const agentResponse = await codeHelperAgent.generate(message);

// 		const responseText =
// 			agentResponse?.response?.messages?.[0]?.content?.[0]?.text ||
// 			agentResponse?.response?.uiMessages?.[0]?.parts?.[0]?.text ||
// 			"Sorry, I could not generate a response.";

// 		console.log(
// 			"✅ Agent responded:",
// 			responseText.substring(0, 100) + "..."
// 		);

// 		const formattedResponse = {
// 			text: responseText,
// 			metadata: {
// 				agentName: "Code Helper Agent",
// 				timestamp: agentResponse?.response?.timestamp,
// 				modelUsed: agentResponse?.response?.modelId,
// 			},
// 		};

// 		res.json(formattedResponse);
// 	} catch (error) {
// 		console.error("❌ Error in agent endpoint:", error);
// 		res.status(500).json({
// 			error: "Agent failed to process request",
// 			message: error instanceof Error ? error.message : "Unknown error",
// 		});
// 	}
// });

// const PORT = process.env.EXPRESS_PORT || 3000;
// app.listen(PORT, () => {
// 	console.log(`Server running on port ${PORT}`);
// });
