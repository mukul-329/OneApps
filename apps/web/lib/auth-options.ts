import { NextAuthOptions, getServerSession } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { demoUsers } from "./demo-users";
import { prisma } from "./prisma";

async function ensureWorkspaceUser(user: (typeof demoUsers)[number]) {
  try {
    await prisma.user.upsert({
      where: { email: user.email },
      update: { name: user.name, role: user.role },
      create: {
        id: user.id,
        name: user.name,
        email: user.email,
        passwordHash: "development-only-credentials-provider",
        role: user.role
      }
    });
  } catch {
    // Local catalog browsing remains available before PostgreSQL is configured.
  }
}

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  pages: { signIn: "/signin" },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) return null;

        const matchedUser = demoUsers.find(
          (user) => user.email === credentials.email && user.password === credentials.password
        );
        if (!matchedUser) return null;

        await ensureWorkspaceUser(matchedUser);
        return {
          id: matchedUser.id,
          name: matchedUser.name,
          email: matchedUser.email,
          role: matchedUser.role
        };
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.userId = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.userId ?? token.sub ?? "";
        session.user.role = token.role as "USER" | "ADMIN";
      }
      return session;
    }
  }
};

export function getAppSession() {
  return getServerSession(authOptions);
}
