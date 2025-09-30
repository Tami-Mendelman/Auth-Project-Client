import { useEffect, useState } from "react";
import BooksPage from "./BooksPage";
import LoginPage from "./LoginPage";
import RegisterPage from "./RegisterPage";
import { getToken, logout, applyAuthHeaderFromStorage } from "../services/auth";

export default function AuthGate() {
  const [logged, setLogged] = useState(!!getToken());
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => { applyAuthHeaderFromStorage(); }, []);

  function handleLogout() {
    logout();
    setLogged(false);
  }

  return (
    <>
      <header className="app-header">
        <h1>Client – Books</h1>
        {logged && (
          <button className="logout-btn" onClick={handleLogout}>
            התנתקות
          </button>
        )}
      </header>

      {!logged ? (
        <section>
          {/* מתג בין התחברות להרשמה */}
          <div style={{ display:"flex", gap:8, margin:"12px 0" }}>
            <button onClick={() => setShowRegister(false)}>
              התחברות
            </button>
            <button onClick={() => setShowRegister(true)}>
              הרשמה
            </button>
          </div>

          {showRegister ? (
            <RegisterPage onSuccess={() => setLogged(true)} />
          ) : (
            <LoginPage onSuccess={() => setLogged(true)} />
          )}
        </section>
      ) : (
        <BooksPage />
      )}
    </>
  );
}
