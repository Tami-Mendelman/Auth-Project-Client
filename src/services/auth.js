import api from "./http";

export async function login(username, password) {
  const res = await api.post("/login", { username, name: username, password });
  const authHeader = res.headers?.authorization; 
  if (!authHeader) throw new Error("Missing Authorization header");
  localStorage.setItem("token", authHeader);
  api.defaults.headers.common["Authorization"] = authHeader;
  return authHeader;
}

export async function register(username, password) {
  await api.post("/register", { username, password }); 
  return await login(username, password);
}

export function getToken() {
  return localStorage.getItem("token");
}

export async function logout() {
  const t = getToken();
  try {
    if (t) {
      await api.post("/logout", {}, { headers: { Authorization: t } });
    }
  } catch {
  } finally {
    localStorage.removeItem("token");
    delete api.defaults.headers.common["Authorization"];
  }
}
export function applyAuthHeaderFromStorage() {
  const t = getToken();
  if (t) api.defaults.headers.common["Authorization"] = t;
  else delete api.defaults.headers.common["Authorization"];
}
