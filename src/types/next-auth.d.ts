import type { DefaultSession } from "next-auth";

export type UserRole = "Engineering Manager" | "Product Manager" | "Developer";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: UserRole;
      timezone: string;
      provider: "credentials" | "google";
    } & DefaultSession["user"];
  }

  interface User {
    id: string;
    role: UserRole;
    timezone: string;
    provider: "credentials" | "google";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    userId?: string;
    role?: UserRole;
    timezone?: string;
    provider?: "credentials" | "google";
  }
}
