const API = import.meta.env.VITE_API_URL || "http://localhost:8000";

export async function post(path, body) {
  const response = await fetch(API + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(
      typeof data.detail === "string" ? data.detail : "Please check the length of your text."
    );
  }
  return data;
}
