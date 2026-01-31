export default function Footer() {
  return (
    <footer className="bg-brand-black text-white">
      <div className="max-w-6xl mx-auto px-4 py-6 text-sm">
        <p className="font-semibold">
          🚨 For emergencies, dial 911
        </p>
        <p className="mt-2 opacity-80">
          © {new Date().getFullYear()} Local Fire Department
        </p>
      </div>
    </footer>
  );
}
