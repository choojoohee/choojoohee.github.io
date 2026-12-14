import type { Book } from "@/types/project";

export function filterBooks(books: Book[], query: string): Book[] {
  const text = query.trim().toLowerCase();
  if (!text) return books;
  return books.filter(
    (book) => book.title.toLowerCase().includes(text) || book.author.toLowerCase().includes(text),
  );
}
