import { useState } from "react";
import { fetchBooks } from "../services/books";
import { getToken } from "../services/auth";

export default function BooksPage() {
  const [books, setBooks]   = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr]         = useState("");
  const [visible, setVisible] = useState(false); 

  async function handleShowBooks() {
    setVisible(true);
    setErr("");
    setLoading(true);

    const token = getToken();
    if (!token) {
      setLoading(false);
      setErr("לא מחובר/ת. התחבר/י קודם.");
      return;
    }

    try {
      const data = await fetchBooks();
      console.log("books:", data); 
      setBooks(data);
    } catch (e) {
      const msg = e?.response ? `HTTP ${e.response.status}` : (e?.message || "שגיאת רשת");
      setErr(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <h2>רשימת ספרים</h2>

      {/* לפני לחיצה בכלל לא מציגים רשימה */}
      {!visible ? (
        <button onClick={handleShowBooks}>הצג ספרים</button>
      ) : loading ? (
        <p>טוען...</p>
      ) : err ? (
        <p style={{ color: "crimson" }}>שגיאה: {err}</p>
      ) : books.length === 0 ? (
        <p>אין ספרים להצגה.</p>
      ) : (
        <ul>
          {books.map((b) => (
            <li key={b.id}>{b.title}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
