import FacebookPageEmbed from "@/components/FacebookPageEmbed";

export default function NewsPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        Latest News
      </h1>

      <FacebookPageEmbed />
    </main>
  );
}