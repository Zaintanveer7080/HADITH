import { createClient } from "@libsql/client";

const client = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

// helper: ensure table exists
async function ensureTable() {
  await client.execute({
    sql: `CREATE TABLE IF NOT EXISTS hadiths (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      text TEXT NOT NULL,
      source TEXT
    );`,
  });
}

export default async function handler(req, res) {
  try {
    await ensureTable();

    if (req.method === "GET") {
      const result = await client.execute("SELECT id, text, source FROM hadiths ORDER BY id DESC;");
      // result.rows is array of arrays; map to objects when possible
      const rows = result.rows || [];
      // libSQL client returns rows as arrays; if columns present use result.columns
      if (result.columns) {
        const cols = result.columns.map(c => c.name);
        const objs = rows.map(r => Object.fromEntries(r.map((val,i)=>[cols[i], val])));
        return res.status(200).json(objs);
      }
      // fallback
      return res.status(200).json(rows);
    }

    if (req.method === "POST") {
      const { text, source } = req.body;
      if (!text) return res.status(400).json({ error: "Missing 'text' field" });
      await client.execute({
        sql: "INSERT INTO hadiths (text, source) VALUES (?, ?);",
        args: [text, source || null],
      });
      return res.status(201).json({ success: true });
    }

    if (req.method === "PUT") {
      const id = req.query?.id || (req.body && req.body.id);
      const { text, source } = req.body;
      if (!id) return res.status(400).json({ error: "Missing id" });
      await client.execute({
        sql: "UPDATE hadiths SET text = ?, source = ? WHERE id = ?;",
        args: [text, source || null, id],
      });
      return res.status(200).json({ success: true });
    }

    if (req.method === "DELETE") {
      const id = req.query?.id;
      if (!id) return res.status(400).json({ error: "Missing id" });
      await client.execute({
        sql: "DELETE FROM hadiths WHERE id = ?;",
        args: [id],
      });
      return res.status(200).json({ success: true });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message || String(err) });
  }
}
