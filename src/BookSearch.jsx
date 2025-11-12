import { useState, useEffect } from "react";
import axios from "axios";
import Bookmarks from "./Bookmarks";

export default function BookSearch() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0); // Google API uses startIndex
  const [totalItems, setTotalItems] = useState(0);

  const BOOKS_PER_PAGE = 12;

  // Load bookmarks from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("bookmarks")) || [];
    setBookmarks(saved);
  }, []);

  // Save bookmarks
  useEffect(() => {
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  // Fetch books
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    fetchBooks(0); // start from first page
  };

  const fetchBooks = async (pageIndex) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `https://www.googleapis.com/books/v1/volumes?q=${query}&startIndex=${pageIndex}&maxResults=${BOOKS_PER_PAGE}`
      );
      setBooks(res.data.items || []);
      setTotalItems(res.data.totalItems || 0);
      setPage(pageIndex);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
    setLoading(false);
  };

  // Bookmark management
  const addBookmark = (book) => {
    const exists = bookmarks.find((b) => b.id === book.id);
    if (!exists) setBookmarks([...bookmarks, book]);
  };

  const removeBookmark = (id) => {
    setBookmarks(bookmarks.filter((b) => b.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">
        📚 Book Finder App
      </h1>

      {/* Search Bar */}
      <form
        onSubmit={handleSearch}
        className="flex justify-center gap-4 mb-10"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for books..."
          className="w-80 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Search
        </button>
      </form>

      {/* Loader */}
      {loading && (
        <div className="flex justify-center items-center py-10">
          <div className="w-8 h-8 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {/* Books Grid */}
      {!loading && (
        <>
          {books.length === 0 ? (
            <p className="text-center text-gray-500">No books found.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {books.map((book) => (
                <div
                  key={book.id}
                  className="p-4 border rounded-lg bg-white shadow hover:shadow-lg transition"
                >
                  <img
                    src={book.volumeInfo.imageLinks?.thumbnail || ""}
                    alt={book.volumeInfo.title}
                    className="w-full h-60 object-contain mb-3"
                  />
                  <h3 className="font-semibold text-lg text-gray-800">
                    {book.volumeInfo.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-2">
                    {book.volumeInfo.authors?.join(", ")}
                  </p>
                  <button
                    onClick={() => addBookmark(book)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-600 transition"
                  >
                    Bookmark
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalItems > BOOKS_PER_PAGE && (
            <div className="flex justify-center items-center gap-4 mt-10">
              <button
                onClick={() => fetchBooks(page - BOOKS_PER_PAGE)}
                disabled={page === 0}
                className={`px-4 py-2 rounded-lg text-white ${
                  page === 0
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-blue-500 hover:bg-blue-600"
                }`}
              >
                Previous
              </button>
              <button
                onClick={() => fetchBooks(page + BOOKS_PER_PAGE)}
                disabled={page + BOOKS_PER_PAGE >= totalItems}
                className={`px-4 py-2 rounded-lg text-white ${
                  page + BOOKS_PER_PAGE >= totalItems
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-blue-500 hover:bg-blue-600"
                }`}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      {/* Bookmarks Section */}
      <Bookmarks bookmarks={bookmarks} removeBookmark={removeBookmark} />
    </div>
  );
}
