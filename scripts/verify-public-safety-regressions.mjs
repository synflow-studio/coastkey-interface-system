import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFile, mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { getSensitivePathReason } from "./public-safety-sensitive-paths.mjs";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));

const rejectedPaths = [
  ".env",
  ".env.local",
  "config/.env.production",
  ".npmrc",
  ".pypirc",
  "certificates/private.pem",
  "certificates/signing.key",
  "certificates/bundle.p12",
  "certificates/bundle.pfx",
  "keys/id_ed25519",
];

for (const path of rejectedPaths) {
  assert.ok(getSensitivePathReason(path), `Expected ${path} to be rejected`);
}

const allowedPaths = [
  ".nvmrc",
  "public/media/favicon.svg",
  "src/domain/coastal-spot.ts",
  "docs/public-safety.md",
];

for (const path of allowedPaths) {
  assert.equal(getSensitivePathReason(path), null, `Expected ${path} to be allowed`);
}

const fixtureRoot = await mkdtemp(join(tmpdir(), "coastkey-public-safety-"));
try {
  const fixtureScripts = join(fixtureRoot, "scripts");
  await mkdir(fixtureScripts);
  await copyFile(
    join(scriptDirectory, "verify-public-safety.mjs"),
    join(fixtureScripts, "verify-public-safety.mjs"),
  );
  await copyFile(
    join(scriptDirectory, "public-safety-sensitive-paths.mjs"),
    join(fixtureScripts, "public-safety-sensitive-paths.mjs"),
  );
  await writeFile(join(fixtureRoot, ".env.local"), "PUBLIC_TEST_VALUE=fixture\n");

  const result = spawnSync(process.execPath, [join(fixtureScripts, "verify-public-safety.mjs")], {
    cwd: fixtureRoot,
    encoding: "utf8",
  });
  assert.notEqual(result.status, 0, "Expected the integrated scanner to reject .env.local");
  assert.match(result.stderr, /\.env\.local: environment file/);
} finally {
  await rm(fixtureRoot, { recursive: true, force: true });
}

console.log("Public-safety filename regressions passed.");
