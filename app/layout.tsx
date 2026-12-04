import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://kiganda-management-system.vercel.app'),
  title: {
    default: 'Highway S.S Management System',
    template: '%s | Highway SMS',
  },
  description:
    'A full-stack school management system for Highway S.S Kiganda to manage students, marks, and fees.',
  openGraph: {
    title: 'Highway S.S Management System',
    description:
      'A full-stack school management system for Highway S.S Kiganda.',
    type: 'website',
    images: [
      {
        url: '/school-hero.png',
        alt: 'Highway Secondary School Kiganda Logo',
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
