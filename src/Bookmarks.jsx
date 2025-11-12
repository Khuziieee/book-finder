export default function Bookmarks({ bookmarks, removeBookmark }) {
  return (
    <div className="mt-12">
      <h2 className="text-3xl font-semibold text-center text-blue-700 mb-6">
        ⭐ Bookmarked Books
      </h2>

      {bookmarks.length === 0 ? (
        <p className="text-center text-gray-500">No bookmarks yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {bookmarks.map((book) => (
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
                onClick={() => removeBookmark(book.id)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-600 transition"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
