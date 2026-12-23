import { getServerSession, type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { upsertOAuthUser, verifyUserCredentials } from "./user-store";

export function isGoogleOAuthConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_CLIENT_ID?.trim() &&
      process.env.GOOGLE_CLIENT_SECRET?.trim()
  );
}

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET ?? process.env.AUTH_SECRET,
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
    CredentialsProvider({
      name: "Email and Password",
      credentials: {
        email: { label: "Work Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = credentials?.email?.trim();
        const password = credentials?.password;

        if (!email || !password) {
          return null;
        }

        const user = await verifyUserCredentials(email, password);
        if (!user) {
          return null;
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image ?? null,
          role: user.role,
          timezone: user.timezone,
          provider: "credentials",
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, account }) {
      if (account?.provider === "google" && user?.email) {
        const stored = await upsertOAuthUser({
          email: user.email,
          name: user.name,
          image: user.image,
        });
        token.userId = stored.id;
        token.role = stored.role;
        token.timezone = stored.timezone;
        token.provider = "google";
        token.name = stored.name;
        token.email = stored.email;
        token.picture = stored.image ?? token.picture;
      } else if (user) {
        token.userId = user.id;
        token.role = user.role;
        token.timezone = user.timezone;
        token.provider = user.provider ?? "credentials";
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.userId ?? token.sub ?? "";
        session.user.role = token.role ?? "Developer";
        session.user.timezone = token.timezone ?? "UTC";
        session.user.provider = token.provider ?? "credentials";
      }
      return session;
    },
  },
};

export function getAuthSession() {
  return getServerSession(authOptions);
}
