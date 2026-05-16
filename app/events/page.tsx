export default function EventsPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <h2 className="text-3xl font-bold mb-4">Events</h2>
            <p>
                Stay tuned for upcoming events hosted by the Reserve Volunteer Fire Department.
            </p>
            <iframe 
                src="https://calendar.google.com/calendar/embed?height=600&wkst=1&ctz=America%2FDetroit&showPrint=0&src=MWVjY2NkYTQyOTc3NTQxMjZlM2YxZDNjNDkzM2U1NmIzMWJkYWNmMzJlNDI4OTFkODk0ZmI3YzNmZmM3Zjk4NkBncm91cC5jYWxlbmRhci5nb29nbGUuY29t&src=ZW4udXNhI2hvbGlkYXlAZ3JvdXAudi5jYWxlbmRhci5nb29nbGUuY29t&color=%231F3D2B&color=%232E5C41" 
                className="w-full max-w-3xl h-96 border-2 border-brand-green rounded-lg shadow-md"
                frameBorder="0" 
                scrolling="no"
            ></iframe>
        </div>
    );
}