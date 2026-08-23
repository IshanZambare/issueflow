import { getServerSession } from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import { redirect } from "next/navigation";

export const authOptions = {
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],
  session: { strategy: "jwt" },
  pages: {
    signIn: "/",
    error: "/?error=auth",
  },
  callbacks: {
    async jwt({ token, profile }) {
      if (profile?.id) token.userId = String(profile.id);
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.userId || token.sub;
      }
      return session;
    },
  },
};

export async function getCurrentUser() {
  const session = await getServerSession(authOptions);
  return session?.user || null;
}

export async function requireUser() {
  const user = await getCurrentUser();

  if (!user?.id) redirect("/");

  return user;
}

export async function requireActionUser() {
  const user = await getCurrentUser();

  if (!user?.id) {
    throw new Error("You must be signed in to do that.");
  }

  return user;
}
