import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (name) => readFileSync(new URL("../" + name, import.meta.url), "utf8").trim();
export const pinnedNode = read(".nvmrc");
assert.match(pinnedNode, /^\d+\.\d+\.\d+$/);
assert.equal(read(".node-version"), pinnedNode, "Update the Node mirror.");
assert.equal(process.versions.node, pinnedNode, "Select the pinned Node runtime.");
if (process.platform === "darwin") {
  assert.doesNotMatch(process.execPath, /^\/(?:opt\/homebrew|usr\/(?:local\/)?(?:bin|Cellar|opt))\//,
    "Select the managed development runtime before running this project.");
}
export const manifest = JSON.parse(read("package.json"));
assert.equal(manifest.engines.node, pinnedNode.split(".")[0] + ".x", "Check engines.node.");
assert.match(manifest.packageManager, /^pnpm@\d+\.\d+\.\d+$/);
const agent = process.env.npm_config_user_agent?.split(" ")[0];
if (agent) assert.equal(agent, manifest.packageManager.replace("@", "/"), "Select the pinned pnpm.");
