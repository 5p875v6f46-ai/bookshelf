import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";

export async function GET() {
  const books = await prisma.book.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      author: true,
      year: true,
      genre: true,
      coverUrl: true,
    },
  });
  return Response.json(books);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { title, author, year, genre, description, coverUrl } = body;

  if (!title || !author) {
    return Response.json(
      { error: "title and author are required" },
      { status: 400 }
    );
  }

  const book = await prisma.book.create({
    data: {
      title,
      author,
      year: year ? Number(year) : null,
      genre: genre || null,
      description: description || null,
      coverUrl: coverUrl || null,
    },
  });

  return Response.json(book, { status: 201 });
}
