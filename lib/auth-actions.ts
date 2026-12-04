'use server';

import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { auth } from '@/auth';

export async function registerUser(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  // Public registration is restricted to parent accounts.
  // Staff and administrator roles must be assigned through
  // an authorized administrative process.
  const role = 'parent';

  if (!email || !password) {
    throw new Error('Missing fields');
  }

  // Hash the password before saving
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        role,
      },
    });
  } catch (error) {
    console.error('Registration failed:', error);
    throw new Error('Could not create user');
  }

  redirect('/login');
}

export async function archiveStudent(id: number) {
  // 1. Verify the user is logged in
  const session = await auth();
  if (!session?.user) {
    throw new Error('Unauthorized: You must be logged in.');
  }

  // 2. Verify the user is an admin
  // Note: You may need to cast session.user as any if TypeScript complains about the role property
  if (session.user.role !== 'admin') {
    throw new Error('Forbidden: Only administrators can archive students.');
  }

  try {
    await prisma.student.update({
      where: { id },
      data: { isArchived: true },
    });
  } catch (error) {
    console.error('Failed to archive student:', error);
    throw new Error('Failed to archive student');
  }

  revalidatePath('/dashboard');
  revalidatePath('/dashboard/students');
}
