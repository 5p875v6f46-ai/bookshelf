import Link from "next/link";

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <p className="text-5xl mb-4">🔍</p>
      <h1 className="text-2xl font-bold mb-2">Page not found</h1>
      <p className="text-gray-500 mb-6">The book you are looking for does not exist.</p>
      <Link href="/" className="text-indigo-600 hover:underline">
        Go back home
      </Link>
    </div>
  );
}
