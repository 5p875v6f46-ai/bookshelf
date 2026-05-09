import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const books = await prisma.book.findMany({
    orderBy: { createdAt: "desc" },
    select: { id: true, title: true, author: true, year: true, genre: true, coverUrl: true },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">My Books</h1>
        <span className="text-sm text-gray-500">
          {books.length} book{books.length !== 1 ? "s" : ""}
        </span>
      </div>

      {books.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-4xl mb-3">📖</p>
          <p className="text-lg font-medium">No books yet</p>
          <p className="text-sm mt-1">Add your first book to get started</p>
          <Link
            href="/books/new"
            className="mt-4 inline-block bg-indigo-600 text-white text-sm px-5 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            + Add Book
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {books.map((book) => (
            <Link
              key={book.id}
              href={`/books/${book.id}`}
              className="bg-white rounded-xl border border-gray-200 p-5 hover:border-indigo-400 hover:shadow-md transition-all group"
            >
              {book.coverUrl && (
                <img
                  src={book.coverUrl}
                  alt={book.title}
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
              )}
              <h2 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-2">
                {book.title}
              </h2>
              <p className="text-sm text-gray-500 mt-1">{book.author}</p>
              <div className="flex gap-2 mt-2 flex-wrap">
                {book.year && (
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                    {book.year}
                  </span>
                )}
                {book.genre && (
                  <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full">
                    {book.genre}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
