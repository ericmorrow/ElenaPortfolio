import Link from "next/link";

export default function NotFound() {
  return (
    <main className="space-y-4">
      <p className="text-sm text-zinc-500 dark:text-zinc-400">404</p>
      <h1 className="text-xl font-medium">This page isn’t here.</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        The page may have moved. Head back to the <Link className="underline" href="/">homepage</Link>.
      </p>
    </main>
  );
}
