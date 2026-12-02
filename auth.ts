import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: 'jwt' },

  providers: [
    Credentials({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },

      async authorize(credentials) {
        const email = credentials?.email;
        const password = credentials?.password;

        if (
          typeof email !== 'string' ||
          typeof password !== 'string' ||
          !email.trim() ||
          !password
        ) {
          return null;
        }

        const user = await prisma.user.findUnique({
          where: { email: email.trim() },
        });

        if (!user || !user.password) {
          return null;
        }

        const isValid = await bcrypt.compare(password, user.password);

        if (!isValid) {
          return null;
        }

        return {
          id: String(user.id),
          email: user.email ?? null,
          role: String(user.role ?? ''),
        };
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = String(user.id);
        token.role = String(user.role ?? '');
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id ? String(token.id) : '';
        session.user.role = token.role ? String(token.role) : '';
      }

      return session;
    },
  },

  pages: {
    signIn: '/login',
  },
});
