export const fetchAjaiReply = async (prompt) => {
  const res = await fetch("/api/ajai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages: [{ role: "user", content: prompt }] }),
  });

  const data = await res.json();
  return data.reply;
};