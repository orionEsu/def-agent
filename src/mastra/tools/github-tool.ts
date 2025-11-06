import { createTool } from "@mastra/core";
import z from "zod";
import type { Repo } from "../utils/definitions";
// import { Repo } from "../utils/definitions";

export const githubTool = createTool({
	id: "get-github",
	description: "Fetches information from GitHub repositories.",
	inputSchema: z.object({
		url: z
			.url()
			.describe(
				"The URL of the GitHub repository to fetch information from."
			),
	}),
	outputSchema: z.object({
		name: z.string(),
		issues: z.number(),
		stars: z.number(),
		owner: z.string(),
		description: z.string(),
	}),
	// api agent to do websearches for footballers. e.g how much rashford earns. or general inof like look through a google docs to find out how many times a letter occurs.
	execute: async ({ context }) => {
		const BASE_GITHUB_API_URL = "https://api.github.com";
		// https://github.com/python-fuse/features
		const username = context.url.split("/")[3];
		const repo = context.url.split("/")[4];

		const URL = `${BASE_GITHUB_API_URL}/repos/${username}/${repo}`;

		try {
			const response = await fetch(URL);
			const data: Repo = await response.json();

			return {
				name: data.name,
				description: data.description,
				stars: data.stargazers_count,
				issues: data.open_issues,
				language: data.language,
				owner: data.owner.login,
			};
		} catch (e) {
			throw new Error("Unable to fetch repo");
		}
	},
});
