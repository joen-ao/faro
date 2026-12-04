import { getEnv, resolveMode, type Env } from "@/lib/env";
import { createMockEmail } from "./mock";
import { createRealEmail } from "./real";
import { createSmtpEmail } from "./smtp";
import type { EmailAdapter } from "./types";

export * from "./types";
export { createMockEmail } from "./mock";
export { createRealEmail, RESEND_ENDPOINT } from "./real";
export { createSmtpEmail } from "./smtp";

/**
 * `real` only when EMAIL_MODE=real, credentials exist AND SEND_ENABLED=true.
 * In every other case the mock is returned (which never touches the network).
 */
export function getEmail(env: Env = getEnv()): EmailAdapter {
  if (env.SEND_ENABLED !== true || resolveMode("email", env) !== "real") return createMockEmail();
  // F59: EMAIL_PROVIDER=smtp sends from the team mailbox (Hostinger) instead of Resend.
  if (env.EMAIL_PROVIDER === "smtp") {
    return createSmtpEmail({ host: env.SMTP_HOST, port: env.SMTP_PORT, user: env.SMTP_USER ?? "", password: env.SMTP_PASSWORD ?? "", sendEnabled: true });
  }
  return createRealEmail({ apiKey: env.RESEND_API_KEY ?? "", sendEnabled: true });
}
