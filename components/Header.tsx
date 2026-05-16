import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-brand-green text-white">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="font-bold text-lg">
          Reserve Volunteer Fire Department
        </h1>
        <div className="space-x-4">
          <Link href="/" className = "text-white hover:text-green-600 transition-colors duration-200">Home</Link>
          <Link href="/about" className = "text-white hover:text-green-600 transition-colors duration-200">About</Link>
          <Link href="/news" className = "text-white hover:text-green-600 transition-colors duration-200">News</Link>
          <Link href="/volunteer" className = "text-white hover:text-green-600 transition-colors duration-200">Volunteer</Link>
          <Link href="/contact" className = "text-white hover:text-green-600 transition-colors duration-200">Contact</Link>
        </div>
      </nav>
    </header>
  );
}
