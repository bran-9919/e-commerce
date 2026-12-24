// Book catalog (mirrors the FES Library reference site), covers bundled locally.
export const books = [
  { id: 1, title: "Crack the Coding Interview", url: "/assets/book-1.jpg", originalPrice: 49.95, salePrice: 14.95, rating: 4.5 },
  { id: 2, title: "Atomic Habits", url: "/assets/book-2.jpg", originalPrice: 39, salePrice: null, rating: 5 },
  { id: 3, title: "Can't Hurt Me", url: "/assets/book-3.jpg", originalPrice: 29, salePrice: null, rating: 5 },
  { id: 4, title: "Deep Work", url: "/assets/book-4.jpg", originalPrice: 44, salePrice: 19, rating: 4.5 },
  { id: 5, title: "The 10X Rule", url: "/assets/book-5.jpg", originalPrice: 32, salePrice: null, rating: 5 },
  { id: 6, title: "Sell Or Be Sold", url: "/assets/book-6.jpg", originalPrice: 70, salePrice: 12.5, rating: 5 },
  { id: 7, title: "Rich Dad Poor Dad", url: "/assets/book-7.jpg", originalPrice: 11, salePrice: 10, rating: 4 },
  { id: 8, title: "Cashflow Quadrant", url: "/assets/book-8.jpg", originalPrice: 38, salePrice: 17.95, rating: 4.5 },
  { id: 9, title: "48 Laws of Power Summary", url: "/assets/book-9.jpg", originalPrice: 35, salePrice: 19.95, rating: 4.5 },
  { id: 10, title: "The 5 Second Rule", url: "/assets/book-10.jpg", originalPrice: 40, salePrice: null, rating: 5 },
  { id: 11, title: "How to Win Friends & Influence People", url: "/assets/book-11.jpg", originalPrice: 30, salePrice: 20, rating: 5 },
  { id: 12, title: "Mastery", url: "/assets/book-12.jpg", originalPrice: 30, salePrice: 12.95, rating: 4.5 },
];

export const bookPrice = (book) => book.salePrice || book.originalPrice;
