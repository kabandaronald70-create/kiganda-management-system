'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { useEffect, useState } from 'react';

interface SidebarProps {
  role: string;
}

const navigation = {
  admin: [
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Students', href: '/dashboard/students' },
    { name: 'Fee Payments', href: '/dashboard/fees' },
    { name: 'Fee Assessments', href: '/dashboard/fees/assessments' },
    { name: 'Payment History', href: '/dashboard/fees/history' },
    { name: 'Teacher Assignments', href: '/dashboard/teacher-assignments' },
    { name: 'Grading Scales', href: '/dashboard/grading-scales' },
    { name: 'Academic Assessments', href: '/dashboard/assessments' },
    { name: 'Student Attendance', href: '/dashboard/attendance' },
    { name: 'Academic Calendar', href: '/dashboard/academic-calendar' },
  ],
  bursar: [
    { name: 'Fee Payments', href: '/dashboard/fees' },
    { name: 'Fee Assessments', href: '/dashboard/fees/assessments' },
    { name: 'Payment History', href: '/dashboard/fees/history' },
  ],
  teacher: [
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'My Students', href: '/dashboard/my-students' },
    { name: 'Academic Assessments', href: '/dashboard/assessments' },
    { name: 'Student Attendance', href: '/dashboard/attendance' },
  ],
  parent: [
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'My Children', href: '/dashboard#children' },
    { name: 'Academic Results', href: '/dashboard#results' },
    { name: 'Fee Balances', href: '/dashboard#fees' },
    { name: 'Payment History', href: '/dashboard#payments' },
  ],
};

export default function Sidebar({ role }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hash, setHash] = useState('');
  const pathname = usePathname();

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);

    syncHash();
    window.addEventListener('hashchange', syncHash);

    return () => {
      window.removeEventListener('hashchange', syncHash);
    };
  }, [pathname]);

  const normalizedRole = role.trim().toLowerCase();

  const navLinks =
    navigation[normalizedRole as keyof typeof navigation] ?? [];

  const displayRole =
    normalizedRole.length > 0
      ? normalizedRole.charAt(0).toUpperCase() + normalizedRole.slice(1)
      : 'Unknown';

  const activeLinkHref = navLinks
    .filter((link) => {
      const [linkPath, linkHash] = link.href.split('#');

      if (linkHash) {
        return pathname === linkPath && hash === `#${linkHash}`;
      }

      if (pathname === linkPath) {
        return linkPath !== '/dashboard' || hash === '';
      }

      return pathname.startsWith(`${linkPath}/`);
    })
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-slate-800 text-white rounded"
      >
        Menu
      </button>

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-slate-800 text-white transform transition-transform duration-200 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:relative md:translate-x-0 min-h-screen p-4 flex flex-col`}
      >
        <div className="text-2xl font-bold mb-8 text-blue-400">
          Highway SMS
        </div>

        <nav className="flex-1">
          <ul className="space-y-2">
            {navLinks.map((link) => {
              const isActive = link.href === activeLinkHref;

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={(event) => {
                      setIsOpen(false);

                      const [linkPath, linkHash] = link.href.split('#');

                      if (
                        normalizedRole !== 'parent' ||
                        !linkHash ||
                        pathname !== linkPath
                      ) {
                        return;
                      }

                      event.preventDefault();

                      if (window.location.hash === `#${linkHash}`) {
                        document.getElementById(linkHash)?.scrollIntoView({
                          behavior: 'smooth',
                          block: 'start',
                        });
                        return;
                      }

                      window.location.hash = linkHash;
                    }}
                    className={`block px-4 py-2 rounded transition-colors ${
                      isActive
                        ? 'bg-blue-600 font-semibold'
                        : 'hover:bg-slate-700'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          {navLinks.length === 0 && (
            <p className="px-4 py-2 text-sm text-slate-300">
              No navigation modules are currently configured for this role.
            </p>
          )}
        </nav>

        <div className="mt-auto pt-4 border-t border-slate-700">
          <p className="text-sm text-slate-400">Role: {displayRole}</p>
        </div>

        <button
          type="button"
          onClick={() => signOut({ callbackUrl: '/' })}
          className="mt-4 w-full rounded bg-red-600 px-4 py-2 text-left font-semibold transition-colors hover:bg-red-700"
        >
          Sign Out
        </button>
      </aside>
    </>
  );
}
