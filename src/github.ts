export interface Life {
  stars: number;
  forks: number;
  version?: string;
  changed?: Date;
}

const token = process.env.GITHUB_TOKEN;
const query = `{ organization(login: "bilarabiya") { repositories(first: 100, privacy: PUBLIC) { nodes {
  url stargazerCount forkCount latestRelease { tagName } defaultBranchRef { target { ... on Commit { committedDate } } }
} } } }`;

async function read(): Promise<Map<string, Life>> {
  if (!token) return new Map();
  try {
    const answer = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      body: JSON.stringify({ query }),
      signal: AbortSignal.timeout(15000),
    });
    const { data } = await answer.json();
    return new Map(
      data.organization.repositories.nodes.map((repo: any) => [
        repo.url,
        {
          stars: repo.stargazerCount,
          forks: repo.forkCount,
          version: repo.latestRelease?.tagName.replace(/^v/, ''),
          changed: repo.defaultBranchRef && new Date(repo.defaultBranchRef.target.committedDate),
        },
      ]),
    );
  } catch {
    console.warn('GitHub did not answer, so the site is built without its numbers');
    return new Map();
  }
}

const lives = await read();
export const lifeOf = (repo: string) => lives.get(repo);
