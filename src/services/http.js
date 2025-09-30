import axios from "axios";

const api = axios.create({
  baseURL: "",
  headers: { "Content-Type": "application/json" },
  timeout: 7000
});

export function httpGet(path, token) {
  return api
    .get(path, { headers: token ? { Authorization: token } : undefined })
    .then((res) => res.data);
}

export function httpPost(path, body, token) {
  return api
    .post(path, body, { headers: token ? { Authorization: token } : undefined })
    .then((res) => res.data);
}

export default api;
