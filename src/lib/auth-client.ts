import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  plugins: [
    inferAdditionalFields({
      user: {
        country: {
          type: "string",
        },
        accountType: {
          type: ["buyer", "seller"],
        },
      },
    }),
  ],
});
