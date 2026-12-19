// Usage: npm run admin:hash   (then type the admin password and press Enter)
// Prints ADMIN_PASSWORD_HASH and a fresh ADMIN_SESSION_SECRET to paste into the
// server's environment variables. The password itself is never stored anywhere.
import { randomBytes, scryptSync } from "node:crypto";
import { createInterface } from "node:readline";

const PROMPT = "Admin password (min 12 chars): ";
const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
// Hide what is typed: only the prompt itself is echoed
rl._writeToOutput = (s) => {
  if (s.includes(PROMPT)) process.stdout.write(s);
};

rl.question(PROMPT, (password) => {
  rl.close();
  process.stdout.write("\n");
  if (password.length < 12) {
    console.error("Too short: use at least 12 characters.");
    process.exit(1);
  }
  const N = 16384;
  const r = 8;
  const p = 1;
  const salt = randomBytes(16);
  const hash = scryptSync(password, salt, 32, { N, r, p });
  const stored = ["scrypt", N, r, p, salt.toString("base64"), hash.toString("base64")].join("$");
  console.log(`ADMIN_PASSWORD_HASH=${stored}`);
  console.log(`ADMIN_SESSION_SECRET=${randomBytes(32).toString("base64url")}`);
});
