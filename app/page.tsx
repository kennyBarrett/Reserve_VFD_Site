import Link from "next/link";
export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-green text-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4">
            Serving Our Community
          </h2>
          <p className="max-w-xl text-lg">
            Dedicated to protecting life, property, and the people of our town.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-6">
        <Link href = '/news'>
          <div className="border p-6 rounded hover:text-green-600">
            <h3 className="font-semibold mb-2">Announcements</h3>
            <p>Latest department news and updates.</p>
          </div>
        </Link>
        <Link href = '/events'>
          <div className="border p-6 rounded hover:text-green-600">
            <h3 className="font-semibold mb-2">Events</h3>
            <p>Community events and training schedules.</p>
          </div>
        </Link>
        <Link href = '/volunteer'>
          <div className="border p-6 rounded hover:text-green-600">
            <h3 className="font-semibold mb-2">Volunteer</h3>
            <p>Interested in joining the department?</p>
          </div>
        </Link>
      </section>
    </>
  );
}

