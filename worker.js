import { betterAuth } from "better-auth";

function createAuth(env, baseURL) {
  return betterAuth({
    appName: "MAVORIQ",
    baseURL,

    trustedOrigins: [
      baseURL,
      "http://localhost:5173",
      "http://127.0.0.1:5173"
    ],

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

function constantTimeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  if (a.length !== b.length) return false;

  let difference = 0;

  for (let i = 0; i < a.length; i++) {
    difference |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }

  return difference === 0;
}

function createStoreSlug(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40)
    .replace(/-+$/g, "");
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

    // Temporary protected setup endpoint.
    if (url.pathname === "/api/internal/seller-store-migrate") {
      if (request.method !== "POST") {
        return new Response("Method not allowed", { status: 405 });
      }

      const suppliedSecret =
        request.headers.get("x-mavoriq-migration-key") || "";

      if (
        !env.MAVORIQ_MIGRATION_SECRET ||
        !constantTimeEqual(
          suppliedSecret,
          env.MAVORIQ_MIGRATION_SECRET
        )
      ) {
        return new Response("Unauthorized", { status: 401 });
      }

      try {
        await env.DB.prepare(`
          CREATE TABLE IF NOT EXISTS seller_store_profiles (
            user_id TEXT PRIMARY KEY NOT NULL,
            store_name TEXT NOT NULL,
            store_slug TEXT NOT NULL COLLATE NOCASE UNIQUE,
            description TEXT NOT NULL DEFAULT '',
            country TEXT NOT NULL DEFAULT '',
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
            updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES user(id) ON DELETE CASCADE
          )
        `).run();

        return Response.json({
          success: true,
          message: "Seller Store database table created successfully."
        });
      } catch (error) {
        console.error("Seller Store migration failed:", error);

        return Response.json({
          success: false,
          message: "Seller Store database setup failed."
        }, { status: 500 });
      }
    }

    // Seller Store Profile API.
    if (url.pathname === "/api/seller/store") {
      if (request.method !== "GET" && request.method !== "PUT") {
        return new Response("Method not allowed", {
          status: 405,
          headers: { Allow: "GET, PUT" }
        });
      }

      try {
        const auth = createAuth(env, url.origin);

        const session = await auth.api.getSession({
          headers: request.headers
        });

        if (!session?.user) {
          return Response.json({
            success: false,
            message: "Please sign in to access your store."
          }, { status: 401 });
        }

        if (session.user.accountType !== "seller") {
          return Response.json({
            success: false,
            message: "Seller account required."
          }, { status: 403 });
        }

        if (request.method === "GET") {
          const store = await env.DB.prepare(`
            SELECT
              user_id,
              store_name,
              store_slug,
              description,
              country,
              created_at,
              updated_at
            FROM seller_store_profiles
            WHERE user_id = ?
          `).bind(session.user.id).first();

          return Response.json({
            success: true,
            store: store || null
          });
        }

        const length = Number(
          request.headers.get("content-length") || 0
        );

        if (length > 12000) {
          return Response.json({
            success: false,
            message: "Request is too large."
          }, { status: 413 });
        }

        const body = await request.json();

        const storeName =
          typeof body.storeName === "string"
            ? body.storeName.trim()
            : "";

        const rawSlug =
          typeof body.storeSlug === "string" &&
          body.storeSlug.trim()
            ? body.storeSlug
            : storeName;

        const storeSlug = createStoreSlug(rawSlug);

        const description =
          typeof body.description === "string"
            ? body.description.trim()
            : "";

        if (storeName.length < 3 || storeName.length > 60) {
          return Response.json({
            success: false,
            message: "Store name must be between 3 and 60 characters."
          }, { status: 400 });
        }

        if (storeSlug.length < 3 || storeSlug.length > 40) {
          return Response.json({
            success: false,
            message: "Store address must contain 3 to 40 valid characters."
          }, { status: 400 });
        }

        if (description.length > 600) {
          return Response.json({
            success: false,
            message: "Store description cannot exceed 600 characters."
          }, { status: 400 });
        }

        const country =
          typeof session.user.country === "string"
            ? session.user.country
            : "";

        try {
          await env.DB.prepare(`
            INSERT INTO seller_store_profiles (
              user_id,
              store_name,
              store_slug,
              description,
              country
            )
            VALUES (?, ?, ?, ?, ?)
            ON CONFLICT(user_id) DO UPDATE SET
              store_name = excluded.store_name,
              store_slug = excluded.store_slug,
              description = excluded.description,
              country = excluded.country,
              updated_at = CURRENT_TIMESTAMP
          `).bind(
            session.user.id,
            storeName,
            storeSlug,
            description,
            country
          ).run();
        } catch (error) {
          if (
            String(error?.message || "").includes("UNIQUE constraint failed")
          ) {
            return Response.json({
              success: false,
              message: "This store address is already in use. Please choose another."
            }, { status: 409 });
          }

          throw error;
        }

        const savedStore = await env.DB.prepare(`
          SELECT
            user_id,
            store_name,
            store_slug,
            description,
            country,
            created_at,
            updated_at
          FROM seller_store_profiles
          WHERE user_id = ?
        `).bind(session.user.id).first();

        return Response.json({
          success: true,
          message: "Store profile saved successfully.",
          store: savedStore
        });
      } catch (error) {
        console.error("Seller Store API error:", error);

        return Response.json({
          success: false,
          message: "Unable to process the store profile request."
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
