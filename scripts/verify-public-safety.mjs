import { readFile, readdir } from "node:fs/promises";
import { extname, join, relative } from "node:path";
import { execFileSync } from "node:child_process";
import { getSensitivePathReason } from "./public-safety-sensitive-paths.mjs";

const root = process.cwd();
const ignoredDirectories = new Set([".git", ".playwright-cli", "dist", "node_modules"]);
const textExtensions = new Set([
  ".css",
  ".html",
  ".js",
  ".json",
  ".md",
  ".mjs",
  ".svg",
  ".ts",
  ".tsx",
  ".txt",
  ".yml",
  ".yaml",
]);

async function collectAllFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (ignoredDirectories.has(entry.name)) continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await collectAllFiles(path)));
    else files.push(path);
  }
  return files;
}

const repositoryRules = [
  { label: "local macOS path", pattern: /\/Users\/[A-Za-z0-9._-]+\// },
  { label: "Codespace path", pattern: /\/workspaces\/[A-Za-z0-9._/-]+/ },
  { label: "file URL", pattern: /file:\/\// },
  { label: "workspace dependency", pattern: /["']workspace:\*/ },
  { label: "private product package reference", pattern: /["'](?:@mqzero|@portfolio-cases)\// },
  { label: "private donor repository URL", pattern: /github\.com(?::|\/)[^\s/]+\/portfolio-cases(?:\.git)?/ },
  { label: "Figma document URL", pattern: /https?:\/\/(?:www\.)?figma\.com\/(?:file|design|proto)\// },
  { label: "Figma node identifier", pattern: /(?:node-id|nodeId)\s*[=:]\s*["']?\d+[.:%-]\d+/ },
  { label: "private key material", pattern: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { label: "secret-like assignment", pattern: /\b(?:api[_-]?key|secret|access[_-]?token)\s*[:=]\s*["'][A-Za-z0-9_./+-]{16,}["']/i },
  { label: "unresolved conflict marker", pattern: /^(?:<{7}|={7}|>{7})/m },
  { label: "unfinished marker", pattern: /\b(?:TODO|FIXME|HACK|placeholder)\b/i },
  { label: "internal task path", pattern: /(?:docs\/ProjectHub|production-backlog\/|incoming-materials\/|User-Prompts-and-Routers\/|\.codex\/skills\/)/ },
];

const failures = [];
const allFiles = await collectAllFiles(root);

for (const file of allFiles) {
  const repoPath = relative(root, file);
  const sensitiveReason = getSensitivePathReason(repoPath);
  if (sensitiveReason) failures.push(`${repoPath}: ${sensitiveReason}`);
}

for (const file of allFiles) {
  if (!textExtensions.has(extname(file)) && !relative(root, file).startsWith(".node")) continue;
  const content = await readFile(file, "utf8");
  const repoPath = relative(root, file);
  if (
    repoPath === "scripts/verify-public-safety.mjs" ||
    repoPath === "scripts/verify-public-safety-regressions.mjs"
  ) continue;
  for (const rule of repositoryRules) {
    if (rule.pattern.test(content)) failures.push(`${repoPath}: ${rule.label}`);
  }
}

for (const file of allFiles) {
  const repoPath = relative(root, file);
  if (/(?:^|\/)(?:source-data|generated-runtime|runtime-data)(?:\/|$)/.test(repoPath)) {
    failures.push(`${repoPath}: generated or source runtime data path`);
  }
}

try {
  const trackedFiles = execFileSync("git", ["ls-files"], {
    cwd: root,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  });
  for (const trackedFile of trackedFiles.split("\n")) {
    if (/^(?:dist|node_modules|\.playwright-cli)\//.test(trackedFile)) {
      failures.push(`${trackedFile}: tracked generated artifact`);
    }
  }
} catch {
  // A copied release source may intentionally have no Git metadata.
}

if (failures.length > 0) {
  console.error("Public-safety verification failed:\n" + failures.map((failure) => `- ${failure}`).join("\n"));
  process.exit(1);
}

console.log("Public-safety verification passed.");
