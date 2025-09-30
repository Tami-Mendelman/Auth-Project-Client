import { useState } from "react";
import { register } from "../services/auth";

export default function RegisterPage({ onSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword]   = useState("");
  const [err, setErr]             = useState("");
  const [loading, setLoading]     = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErr(""); setLoading(true);
    try {
      await register(username.trim(), password);
      onSuccess?.(); 
    } catch (e) {
      const msg = e?.response?.data?.error || e?.message || "שגיאה";
      setErr(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <h2>הרשמה</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: 360 }}>
        <input
          type="text"
          placeholder="שם משתמש"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
          style={{ width:"100%", marginBottom:8, padding:8 }}
        />
        <input
          type="password"
          placeholder="סיסמה"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          style={{ width:"100%", marginBottom:8, padding:8 }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{ width:"100%", padding:10 }}
        >
          {loading ? "נרשם..." : "יצירת משתמש והתחברות"}
        </button>

        {err && <p style={{ color:"crimson", marginTop:8 }}>שגיאה: {err}</p>}
      </form>
    </section>
  );
}
