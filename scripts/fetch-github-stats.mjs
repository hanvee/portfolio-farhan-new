#!/usr/bin/env node
// Build-time snapshot of Farhan's GitHub stats -> lib/github-stats.json
//
//   node scripts/fetch-github-stats.mjs [login]
//
// Uses the GitHub CLI (`gh`) for auth, so no token is read, stored or committed
// here. Run it whenever you want fresh numbers, then commit the JSON. The site
// itself never calls GitHub at runtime.
//
// "contributions" follows GitHub's own profile counter, which includes private
// contributions (anonymised) because the profile setting is enabled.
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const login = process.argv[2] ?? "hanvee";

const gql = (query, vars = {}) => {
  const args = ["api", "graphql", "-f", `query=${query}`];
  for (const [k, v] of Object.entries(vars)) args.push("-F", `${k}=${v}`);
  const out = JSON.parse(execFileSync("gh", args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }));
  if (out.errors) throw new Error(JSON.stringify(out.errors));
  return out.data.user;
};

const main = gql(
  `query($login:String!){ user(login:$login){
    createdAt
    publicRepos: repositories(ownerAffiliations:OWNER, privacy:PUBLIC){totalCount}
    ownedRepos: repositories(ownerAffiliations:OWNER){totalCount}
    contributedRepos: repositoriesContributedTo(contributionTypes:[COMMIT,PULL_REQUEST,REPOSITORY], includeUserRepositories:true, first:1){totalCount}
    organizations(first:50){totalCount}
    pullRequests{totalCount}
    mergedPullRequests: pullRequests(states:MERGED){totalCount}
    languageRepos: repositories(ownerAffiliations:OWNER, privacy:PUBLIC, isFork:false, first:100){nodes{primaryLanguage{name}}}
    contributionsCollection{
      startedAt endedAt
      restrictedContributionsCount
      totalCommitContributions totalPullRequestContributions totalRepositoryContributions
      contributionCalendar{ totalContributions weeks{ contributionDays{ date contributionCount } } }
    }
  } }`,
  { login },
);

const c = main.contributionsCollection;
const days = c.contributionCalendar.weeks.flatMap((w) => w.contributionDays);

let longest = 0;
let run = 0;
for (const d of days) {
  run = d.contributionCount > 0 ? run + 1 : 0;
  longest = Math.max(longest, run);
}

const langCount = new Map();
for (const n of main.languageRepos.nodes) {
  const name = n.primaryLanguage?.name;
  if (name) langCount.set(name, (langCount.get(name) ?? 0) + 1);
}
const languages = [...langCount.entries()]
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .slice(0, 6)
  .map(([name, repos]) => ({ name, repos }));

const asOf = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(new Date());

const snapshot = {
  login,
  asOf,
  source: "GitHub GraphQL API (contributionsCollection), fetched with the gh CLI",
  window: { from: days[0].date, to: days[days.length - 1].date },
  contributions: {
    total: c.contributionCalendar.totalContributions,
    private: c.restrictedContributionsCount,
    public: c.contributionCalendar.totalContributions - c.restrictedContributionsCount,
    commitsPublic: c.totalCommitContributions,
    pullRequestsPublic: c.totalPullRequestContributions,
    activeDays: days.filter((d) => d.contributionCount > 0).length,
    longestStreak: longest,
  },
  allTime: {
    pullRequests: main.pullRequests.totalCount,
    pullRequestsMerged: main.mergedPullRequests.totalCount,
    repositoriesOwned: main.ownedRepos.totalCount,
    repositoriesPublic: main.publicRepos.totalCount,
    repositoriesContributedTo: main.contributedRepos.totalCount,
    organizations: main.organizations.totalCount,
    onGithubSince: main.createdAt.slice(0, 4),
  },
  languages,
  daily: { start: days[0].date, counts: days.map((d) => d.contributionCount) },
};

writeFileSync(new URL("../lib/github-stats.json", import.meta.url), JSON.stringify(snapshot) + "\n");
console.log(`wrote lib/github-stats.json (${days.length} days, ${snapshot.contributions.total} contributions, as of ${asOf})`);
