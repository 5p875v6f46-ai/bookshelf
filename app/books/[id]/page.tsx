import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import DeleteButton from "./DeleteButton";

export const dynamic = "force-dynamic";

export default async function BookPage(props: { params: Promise<{ id: string }> }) {
  const { id } = await props.params;
  const book = await prisma.book.findUnique({ where: { id: Number(id) } });
  if (!book) notFound();

  return (
    <div className="max-w-2xl mx-auto">
      <Link href="/" className="text-sm text-indigo-600 hover:underline mb-6 inline-block">
        ← Back to books
      </Link>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {book.coverUrl && (
          <img
            src={book.coverUrl}
            alt={book.title}
            className="w-full h-56 object-cover"
          />
        )}

        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{book.title}</h1>
              <p className="text-gray-500 mt-1 text-lg">{book.author}</p>
            </div>
            <DeleteButton bookId={book.id} />
          </div>

          <div className="flex gap-2 mt-4 flex-wrap">
            {book.year && (
              <span className="text-sm bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                {book.year}
              </span>
            )}
            {book.genre && (
              <span className="text-sm bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full">
                {book.genre}
              </span>
            )}
          </div>

          {book.description && (
            <div className="mt-6">
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                Description
              </h2>
              <p className="text-gray-700 leading-relaxed">{book.description}</p>
            </div>
          )}

          <p className="text-xs text-gray-400 mt-6">
            Added {new Date(book.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
}
