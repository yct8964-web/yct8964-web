import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync, existsSync, appendFileSync, renameSync } from "node:fs";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const owner = "yct8964-web";
const names = ["frame-ledger", "control-layer-for-generative-filmmaking", "yct8964-web"];
const now = new Date();
const recentSince = now.getTime() - 7 * 86400_000;
const query = `query($owner:String!, $name:String!) {
  repository(owner:$owner, name:$name) {
    visibility nameWithOwner stargazerCount forkCount
    open:issues(states:OPEN) { totalCount }
    closed:issues(states:CLOSED) { totalCount }
    prs:pullRequests(states:OPEN) { totalCount }
    recentIssues:issues(first:20,orderBy:{field:UPDATED_AT,direction:DESC}) {
      nodes { number updatedAt url comments { totalCount } }
    }
    recentPRs:pullRequests(first:20,orderBy:{field:UPDATED_AT,direction:DESC}) {
      nodes { number updatedAt url comments { totalCount } }
    }
  }
}`;
async function lookup(name) {
  let payload;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      payload = JSON.parse(execFileSync("gh", ["api", "graphql", "-f", "query=" + query, "-f", "owner=" + owner, "-f", "name=" + name], { encoding: "utf8" }));
      break;
    } catch (error) {
      if (attempt === 3) throw error;
      await delay(attempt * 1000);
    }
  }
  const r = payload.data?.repository;
  if (!r || r.visibility !== "PUBLIC" || r.nameWithOwner !== owner + "/" + name) {
    throw new Error("A tracked public repository is unavailable. Snapshot aborted.");
  }
  function recent(connection, type) {
    return connection.nodes.filter(item => Date.parse(item.updatedAt) >= recentSince).map(item => ({
      type, number: item.number, url: item.url, updatedAt: item.updatedAt, comments: item.comments.totalCount,
    }));
  }
  return {
    repository: r.nameWithOwner, stars: r.stargazerCount, forks: r.forkCount,
    openIssues: r.open.totalCount, closedIssues: r.closed.totalCount, openPullRequests: r.prs.totalCount,
    recentFeedback: [...recent(r.recentIssues, "issue"), ...recent(r.recentPRs, "pull")],
  };
}
const folder = process.argv[2];
if (!folder) throw new Error("Usage: node maintenance/snapshot.mjs OUTPUT_DIRECTORY");
const repositories = [];
for (const name of names) repositories.push(await lookup(name));
const observedAt = now.toISOString();
const day = observedAt.slice(0, 10);
const history = join(folder, "history");
mkdirSync(history, { recursive: true });
const daily = join(history, day + ".json");
const before = existsSync(daily) ? JSON.parse(readFileSync(daily, "utf8")) : null;
if (JSON.stringify(before?.repositories) !== JSON.stringify(repositories)) {
  const body = JSON.stringify({ schemaVersion: 1, observedAt, repositories }, null, 2) + "\n";
  for (const dest of [daily, join(folder, "latest.json")]) {
    writeFileSync(dest + ".tmp", body);
    renameSync(dest + ".tmp", dest);
  }
}
const lines = [
  "Public repositories observed at " + observedAt, "",
  "| Repository | Stars | Forks | Open issues | Closed issues | Open PRs |",
  "| --- | ---: | ---: | ---: | ---: | ---: |",
  ...repositories.map(r => "| " + [r.repository, r.stars, r.forks, r.openIssues, r.closedIssues, r.openPullRequests].join(" | ") + " |"),
  "", "Issues and pull requests updated in the last seven days (up to 20 each per repository):", "",
];
const recent = repositories.flatMap(r => r.recentFeedback.map(f => "- [" + r.repository + "#" + f.number + "](" + f.url + ") · " + f.type + " · " + f.comments + " comments"));
lines.push(...(recent.length ? recent : ["No public items in this window."]));
console.log(lines.join("\n"));
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join("\n") + "\n");
