export interface BookSummary {
  id: number;
  title: string;
  author: string;
  year: number | null;
  genre: string | null;
  coverUrl: string | null;
}

export interface Book extends BookSummary {
  description: string | null;
  createdAt: string;
  updatedAt: string;
}
