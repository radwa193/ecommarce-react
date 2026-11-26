import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { API } from "./api";

export const authOptions: NextAuthOptions = {
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: {},
        password: {},
      },
      async authorize(credentials) {
        const res = await fetch(`${API}/auth/signin`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: credentials?.email,
            password: credentials?.password,
          }),
        });
        const data = await res.json();

        if (data.message !== "success") {
          throw new Error(data.message || "Incorrect email or password");
        }

        const verifyRes = await fetch(`${API}/auth/verifyToken`, {
          headers: { token: data.token },
        });
        const verifyData = await verifyRes.json();

        return {
          id: verifyData.decoded.id,
          name: data.user.name,
          email: data.user.email,
          token: data.token,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.token = user.token;
        token.id = user.id;
      }
      if (trigger === "update" && session) {
        if (session.name) token.name = session.name;
        if (session.email) token.email = session.email;
        if (session.token) token.token = session.token;
      }
      return token;
    },
    async session({ session, token }) {
      session.token = token.token;
      session.user.id = token.id;
      session.user.name = token.name as string;
      session.user.email = token.email as string;
      return session;
    },
  },
};
