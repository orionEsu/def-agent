export interface Repo {
	name: string;
	owner: {
		login: string;
	};
	description: string;
	stargazers_count: number;
	open_issues: number;
	language: string;
}
