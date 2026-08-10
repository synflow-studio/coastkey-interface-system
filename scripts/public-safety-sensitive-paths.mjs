import { basename, extname } from "node:path";

const sensitiveNames = new Map([
  [".npmrc", "npm credentials file"],
  [".pypirc", "Python registry credentials file"],
  ["id_rsa", "private key file"],
  ["id_dsa", "private key file"],
  ["id_ecdsa", "private key file"],
  ["id_ed25519", "private key file"],
]);

const sensitiveExtensions = new Map([
  [".key", "private key file"],
  [".pem", "PEM credential or certificate file"],
  [".p12", "PKCS#12 credential file"],
  [".pfx", "PKCS#12 credential file"],
]);

export function getSensitivePathReason(path) {
  const name = basename(path).toLowerCase();
  if (name === ".env" || name.startsWith(".env.")) return "environment file";
  return sensitiveNames.get(name) ?? sensitiveExtensions.get(extname(name)) ?? null;
}
