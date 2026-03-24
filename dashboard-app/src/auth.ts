import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

// Instantiate PrismaClient
const prisma = new PrismaClient()

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        const email = credentials.email as string;
        const password = credentials.password as string;

        let user = await prisma.user.findUnique({ where: { email } });

        // Auto-seed the Super Admin if it's their first time logging in
        if (!user && email === "coo@metamorphosis.com.bd" && password === "#Maryam5599") {
          const hashedPassword = await bcrypt.hash(password, 10);
          user = await prisma.user.create({
            data: {
              email,
              password: hashedPassword,
              name: "Chief Operating Officer",
              role: "ADMIN",
              isApproved: true
            }
          });
          return { id: user.id, name: user.name, email: user.email, role: user.role, isApproved: user.isApproved };
        }

        if (user && user.password) {
          const isValid = await bcrypt.compare(password, user.password);
          if (isValid) {
            return { id: user.id, name: user.name, email: user.email, role: user.role, isApproved: user.isApproved };
          }
        }
        return null; // Invalid credentials
      }
    })
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (!user.email) return false;
      
      // If logging in via Credentials, authorize already verified the password
      if (account?.provider === "credentials") {
         return true; 
      }

      return false;
    },
    async jwt({ token, user }) {
      if (user?.email) {
        const dbUser = await prisma.user.findUnique({ where: { email: user.email } });
        if (dbUser) {
          token.role = dbUser.role;
          token.isApproved = dbUser.isApproved;
          token.id = dbUser.id;
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.role = token.role as string;
        session.user.isApproved = token.isApproved as boolean;
        session.user.id = token.id as string;
      }
      return session;
    }
  },
  events: {
    async createUser({ user }) {
      // Make the first user an admin automatically (safety net)
      const count = await prisma.user.count();
      if (count === 1) {
        await prisma.user.update({
          where: { id: user.id },
          data: { role: "ADMIN", isApproved: true },
        });
      }
    }
  }
})
