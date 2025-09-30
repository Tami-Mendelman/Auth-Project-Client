import { useState } from "react";
import { login } from "../services/auth";

export default function LoginPage({ onSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [ok, setOk] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErr(""); setOk(false);
    try {
      await login(username, password);
      setOk(true);
      onSuccess?.();
    } catch (e) {
      setErr(e?.response?.data?.error || e.message || "שגיאה");
    }
  }

  return (
    <section>
      <h2>התחברות</h2>
      <form onSubmit={handleSubmit} style={{ display:"grid", gap:12, maxWidth:320 }}>
        <input
          placeholder="שם משתמש"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
        />
        <input
          placeholder="סיסמה"
          type="password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />
        <button type="submit">כניסה</button>
      </form>
      {ok && <p style={{ color:"green" }}>נכנסת בהצלחה ✅</p>}
      {err && <p style={{ color:"crimson" }}>שגיאה: {err}</p>}
    </section>
  );
}
