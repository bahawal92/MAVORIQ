import { betterAuth } from "better-auth";
import { getMigrations } from "better-auth/db/migration";

function createAuth(env, baseURL) {
  return betterAuth({
    appName: "MAVORIQ",
    baseURL,
    secret: env.BETTER_AUTH_SECRET,
    database: env.DB,

    emailAndPassword: {
      enabled: true,
      minPasswordLength: 8,
      maxPasswordLength: 128
    },

    user: {
      additionalFields: {
        country: {
          type: "string",
          required: true,
          input: true
        },
        accountType: {
          type: ["buyer", "seller"],
          required: true,
          input: true
        }
      }
    },

    advanced: {
      ipAddress: {
        ipAddressHeaders: ["cf-connecting-ip"]
      }
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({
        success: true,
        service: "MAVORIQ API",
        status: "online"
      });
    }

    if (url.pathname === "/api/db-check") {
      const result = await env.DB
        .prepare("SELECT 1 AS connected")
        .first();

      return Response.json({
        success: true,
        database: "connected",
        result
      });
    }

    if (url.pathname === "/api/internal/migrate") {
      if (request.method !== "POST") {
        return new Response("Method not allowed", { status: 405 });
      }

      const migrationKey = request.headers.get(
        "x-mavoriq-migration-key"
      );

      if (
        !env.MAVORIQ_MIGRATION_SECRET ||
        migrationKey !== env.MAVORIQ_MIGRATION_SECRET
      ) {
        return new Response("Unauthorized", { status: 401 });
      }

      try {
        const auth = createAuth(env, url.origin);

        const {
          toBeCreated,
          toBeAdded,
          runMigrations
        } = await getMigrations(auth.options);

        if (
          toBeCreated.length === 0 &&
          toBeAdded.length === 0
        ) {
          return Response.json({
            success: true,
            message: "No migrations needed"
          });
        }

        await runMigrations();

        return Response.json({
          success: true,
          message: "Database migration completed",
          created: toBeCreated.map(item => item.table),
          added: toBeAdded.map(item => item.table)
        });
      } catch (error) {
        console.error("Migration error:", error);

        return Response.json({
          success: false,
          message: "Database migration failed"
        }, { status: 500 });
      }
    }

    if (url.pathname.startsWith("/api/auth/")) {
      try {
        const auth = createAuth(env, url.origin);
        return await auth.handler(request);
      } catch (error) {
        console.error("Authentication error:", error);

        return Response.json({
          success: false,
          message: "Authentication service unavailable"
        }, { status: 500 });
      }
    }

    if (url.pathname.startsWith("/api/")) {
      return Response.json({
        success: false,
        message: "API endpoint not found"
      }, { status: 404 });
    }

    return env.ASSETS.fetch(request);
  }
};
