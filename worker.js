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

    if (url.pathname.startsWith("/api/")) {
      return Response.json({
        success: false,
        message: "API endpoint not found"
      }, { status: 404 });
    }

    return env.ASSETS.fetch(request);
  }
};
