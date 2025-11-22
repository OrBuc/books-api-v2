import { useEffect, useState } from "react";
import axios from "axios";
import AddBookForm from "./components/AddBookForm.jsx";

const BASE_URL = "http://localhost:3001/api/books";

function BookList() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await axios.get(BASE_URL);
        setBooks(res.data);
      } catch (err) {
        setError(err.message || "אירעה שגיאה בשליפת הספרים");
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  const handleAddBook = async (title, author) => {
    try {
      setLoading(true);
      setError(null);
      const res = await axios.post(BASE_URL, { title, author });
      const createdBook = res.data;
      setBooks((prev) => [...prev, createdBook]);
    } catch (err) {
      setError(err.message || "אירעה שגיאה בהוספת הספר");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBook = async (id) => {
    try {
      setLoading(true);
      setError(null);
      await axios.delete(`${BASE_URL}/${id}`);
      setBooks((prev) => prev.filter((book) => book._id !== id));
    } catch (err) {
      setError(err.message || "אירעה שגיאה במחיקת הספר");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h1>רשימת ספרים</h1>

      <AddBookForm onAddBook={handleAddBook} />

      {loading && <p>טוען...</p>}

      {error && <p style={{ color: "red" }}>שגיאה: {error}</p>}

      {!loading && !error && books.length === 0 && (
        <p>אין ספרים במסד הנתונים.</p>
      )}

      {!loading && !error && books.length > 0 && (
        <ul>
          {books.map((book) => (
            <li key={book._id} style={{ marginBottom: "0.5rem" }}>
              <strong>{book.title}</strong> – {book.author}{" "}
              <button
                type="button"
                onClick={() => handleDeleteBook(book._id)}
                style={{ marginLeft: "0.5rem" }}
              >
                מחק
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default BookList;
