import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-[70vh] grid place-items-center bg-warmwhite text-ink px-6">
      <div className="flex flex-col items-center text-center gap-6">
        <span className="font-display text-6xl text-terracotta">404</span>
        <p className="text-stone-dark max-w-sm">
          The page you’re looking for has drifted into the desert.
        </p>
        <Link href="/he" className="btn-primary">
          Casa Marie
        </Link>
      </div>
    </main>
  );
}
