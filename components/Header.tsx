import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-brand-green text-white">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="font-bold text-lg">
          Local Fire Department
        </h1>
        <div className="space-x-4">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/news">News</Link>
          <Link href="/volunteer">Volunteer</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </nav>
    </header>
  );
}
