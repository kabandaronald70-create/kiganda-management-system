import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image
        src="/school-hero.png"
        alt="Highway Secondary School Campus"
        fill
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        quality={50}
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/35" />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-5 text-center sm:px-8">
        <h1 className="text-3xl font-bold leading-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] sm:text-4xl lg:text-5xl">
          Highway SS Management System
        </h1>
        <p className="mt-4 text-lg text-gray-100 drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] sm:text-xl">
          Welcome to the Highway SS Management System
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-6 z-10 flex items-center justify-between px-5 sm:bottom-10 sm:px-10 lg:px-16">
        <Link
          href="/login"
          prefetch={false}
          className="min-w-28 rounded-lg bg-blue-600 px-5 py-3 text-center font-semibold text-white shadow-lg transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Login
        </Link>
        <Link
          href="/register"
          prefetch={false}
          className="min-w-28 rounded-lg border border-white/90 bg-white/95 px-5 py-3 text-center font-semibold text-blue-700 shadow-lg transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Register
        </Link>
      </div>
    </main>
  );
}
