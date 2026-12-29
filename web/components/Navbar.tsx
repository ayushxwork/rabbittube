import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200/60 dark:border-neutral-800/60 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md transition-smooth">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-semibold text-base tracking-tight text-neutral-900 dark:text-neutral-100 hover:opacity-75 transition-smooth"
        >
          <span className="w-2 h-2 rounded-full bg-red-500 shadow-sm shadow-red-500/40" />
          <span>RabbitTube</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm font-medium">
          <Link
            href="/"
            className="text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100/80 dark:hover:bg-neutral-800/60 px-3 py-1.5 rounded-full transition-smooth"
          >
            Explore
          </Link>
          <Link
            href="/library"
            className="text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100/80 dark:hover:bg-neutral-800/60 px-3 py-1.5 rounded-full transition-smooth"
          >
            Library
          </Link>
        </nav>
      </div>
    </header>
  );
}
