import "server-only";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { attachDatabasePool, waitUntil } from "@vercel/functions";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { betterAuth } from "better-auth/minimal";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";
import { headers } from "next/headers";
import { cache } from "react";
import type { ZodType } from "zod";
import { randomAvatar } from "@/lib/avatars";
import { canResetPassword, sendResetLink } from "./reset";
import { newPasswordSchema, profileSchema, registerSchema } from "./validation";

function required(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

/** What a request must contain, besides what Better Auth checks itself. */
const schemas: Record<string, ZodType | undefined> = {
  "/sign-up/email": registerSchema,
  "/update-user": profileSchema,
  "/reset-password": newPasswordSchema,
};

function createClient() {
  const client = new MongoClient(required("MONGODB_URI"), {
    appName: "martique-web",
    maxPoolSize: 5,
    // Without this, a connection nobody uses stays open for good, and the free cluster has room for 500.
    maxIdleTimeMS: process.env.VERCEL ? 5_000 : 60_000,
    serverSelectionTimeoutMS: 8_000,
  });
  if (process.env.VERCEL) attachDatabasePool(client);
  return client;
}

function createAuth(client: MongoClient) {
  const baseURL = new URL(required("BETTER_AUTH_URL")).origin;
  const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } = process.env;

  return betterAuth({
    appName: "Martique",
    baseURL,
    secret: required("BETTER_AUTH_SECRET"),
    trustedOrigins: [baseURL],
    database: mongodbAdapter(client.db(process.env.MONGODB_DB_NAME || "martique"), { client }),

    emailAndPassword: {
      enabled: true,
      minPasswordLength: 6,
      maxPasswordLength: 128,
      autoSignIn: true,
      sendResetPassword: sendResetLink,
      resetPasswordTokenExpiresIn: 60 * 60,
      // Whoever knew the old password is out, on every device.
      revokeSessionsOnPasswordReset: true,
    },
    rateLimit: { customRules: { "/request-password-reset": { window: 60, max: 3 } } },
    // The answer doesn't wait for the mail, so its speed can't tell whether an email has an account.
    advanced: process.env.VERCEL ? { backgroundTasks: { handler: waitUntil } } : {},
    socialProviders:
      GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET
        ? {
            google: {
              clientId: GOOGLE_CLIENT_ID,
              clientSecret: GOOGLE_CLIENT_SECRET,
              prompt: "select_account",
            },
          }
        : {},

    user: {
      modelName: "users",
      additionalFields: {
        // `input: false`: no request to sign up or edit a profile can set these.
        role: { type: "string", required: false, defaultValue: "buyer", input: false },
        status: { type: "string", required: false, defaultValue: "active", input: false },
        phone: { type: "string", required: false },
        bio: { type: "string", required: false },
      },
    },

    // Always read the session from the database, so a block takes effect at once.
    session: { cookieCache: { enabled: false } },

    databaseHooks: {
      user: {
        create: {
          // Everyone starts as a Buyer with a picture, however they sign up. Google sends the picture that people have there.
          before: async (user) => ({ data: { ...user, image: user.image || randomAvatar(), role: "buyer", status: "active" } }),
        },
      },
      session: {
        create: {
          before: async (session, ctx) => {
            const user = await ctx?.context.internalAdapter.findUserById(session.userId);
            if ((user as { status?: string } | null)?.status === "blocked") {
              throw new APIError("FORBIDDEN", {
                code: "ACCOUNT_BLOCKED",
                message: "Your account is blocked. Please contact support.",
              });
            }
          },
        },
      },
    },

    hooks: {
      before: createAuthMiddleware(async (ctx) => {
        const schema = schemas[ctx.path];
        if (!schema) return;
        const result = schema.safeParse(ctx.body ?? {});
        if (!result.success) {
          throw new APIError("BAD_REQUEST", {
            code: "INVALID_INPUT",
            message: result.error.issues[0]?.message ?? "Please check the form.",
          });
        }
      }),
    },

    plugins: [
      jwt({
        // Express checks these same three values. See src/middleware/auth.ts in the server.
        jwt: { issuer: baseURL, audience: baseURL, expirationTime: "15m", definePayload: () => ({}) },
        disableSettingJwtHeader: true,
      }),
      nextCookies(),
    ],

    disabledPaths: [
      ...(canResetPassword() ? [] : ["/request-password-reset", "/reset-password"]),
      "/send-verification-email",
      "/verify-email",
      "/change-email",
      "/delete-user",
    ],
  });
}

/** Kept outside the module: in development every change loads the module again, and each load would open new connections. */
const shared = globalThis as { martiqueClient?: MongoClient };
let auth: ReturnType<typeof createAuth> | undefined;

/**
 * Created on first use, so building the site needs no secrets.
 * The driver never replaces a connection that failed to open, and `connect()` does.
 * Once connected it returns straight away.
 */
export async function getAuth() {
  const database = (shared.martiqueClient ??= createClient());
  await database.connect().catch(() => database.connect());
  return (auth ??= createAuth(database));
}

export type Auth = ReturnType<typeof createAuth>;
export type Role = "buyer" | "seller" | "admin";

/** The signed-in user, read once per request. Null when signed out or blocked. */
export const getUser = cache(async () => {
  const session = await (await getAuth()).api.getSession({ headers: await headers() });
  if (!session || session.user.status === "blocked") return null;
  return { ...session.user, role: session.user.role as Role };
});
