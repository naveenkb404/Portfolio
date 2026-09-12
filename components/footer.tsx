export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 text-sm text-zinc-600 sm:flex-row">
        <p>© {new Date().getFullYear()} Naveen Kumar B. All rights reserved.</p>

        <p>
          Built with Next.js, TypeScript & curiosity.
        </p>
      </div>
    </footer>
  );
}