import Link from 'next/link';
import Logo from '@/components/Logo';

export default function NotFound() {
  return (
    <main className="min-h-[70vh] grid place-items-center bg-warmwhite text-ink px-6">
      <div className="flex flex-col items-center text-center gap-6">
        <span className="font-display text-6xl text-terracotta">404</span>
        <p className="text-stone-dark max-w-sm">
          The page you’re looking for has drifted into the desert.
        </p>
        <Link href="/he" className="inline-flex rounded-2xl bg-black p-2 shadow-soft transition-transform hover:-translate-y-0.5" aria-label="Casa Marie">
          <Logo className="w-36 rounded-xl" />
        </Link>
      </div>
    </main>
  );
}
