import { access, readFile, readdir } from "node:fs/promises";
import { dirname, extname, join, relative, resolve } from "node:path";

const root = process.cwd();

async function collectMarkdown(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if ([".git", "dist", "node_modules"].includes(entry.name)) continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await collectMarkdown(path)));
    else if (extname(entry.name) === ".md") files.push(path);
  }
  return files;
}

const failures = [];
for (const file of await collectMarkdown(root)) {
  const content = await readFile(file, "utf8");
  const links = [...content.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)].map((match) => match[1]);
  for (const link of links) {
    if (/^(?:https?:|mailto:|#)/.test(link)) continue;
    const cleanPath = link.split("#")[0];
    if (!cleanPath) continue;
    const target = resolve(dirname(file), decodeURIComponent(cleanPath));
    if (!target.startsWith(root)) {
      failures.push(`${relative(root, file)}: link leaves repository (${link})`);
      continue;
    }
    try {
      await access(target);
    } catch {
      failures.push(`${relative(root, file)}: missing link target (${link})`);
    }
  }
}

if (failures.length > 0) {
  console.error("Link verification failed:\n" + failures.map((failure) => `- ${failure}`).join("\n"));
  process.exit(1);
}

console.log("Markdown link verification passed.");
