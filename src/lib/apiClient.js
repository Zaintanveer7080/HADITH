// src/lib/apiClient.js
// Simple wrapper for Hadiths API
export async function fetchHadiths() {
  const res = await fetch("/api/hadiths");
  if (!res.ok) throw new Error("Failed to fetch hadiths");
  return res.json();
}
export async function addHadith({ text, source }) {
  const res = await fetch("/api/hadiths", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({ text, source })
  });
  if (!res.ok) throw new Error("Failed to add hadith");
  return res.json();
}
export async function updateHadith({ id, text, source }) {
  const res = await fetch("/api/hadiths", {
    method: "PUT",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({ id, text, source })
  });
  if (!res.ok) throw new Error("Failed to update hadith");
  return res.json();
}
export async function deleteHadith(id) {
  const res = await fetch(`/api/hadiths?id=${id}`, {
    method: "DELETE"
  });
  if (!res.ok) throw new Error("Failed to delete hadith");
  return res.json();
}
