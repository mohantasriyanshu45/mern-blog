const BASE = (window.__API_URL__ || "http://localhost:5000").replace(/\/$/, "");

async function request(path, options) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

export const getPosts = () => request("/api/posts");
export const createPost = (post) =>
  request("/api/posts", { method: "POST", body: JSON.stringify(post) });
export const deletePost = (id) => request(`/api/posts/${id}`, { method: "DELETE" });
