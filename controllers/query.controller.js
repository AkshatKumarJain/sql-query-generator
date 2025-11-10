import pool from "../connection.js";
import { generateSQLQuery } from "../services/openai.service.js";

export const handleSQLQuery = async (req, res) => {
  try {
    const { table, userQuery } = req.body;

    if (!table || !userQuery) {
      return res.status(400).json({ error: "Missing required fields: table or userQuery" });
    }

    // Step 1: Generate query
    const sqlQuery = await generateSQLQuery(process.env.DB_NAME, table, userQuery);

    // Step 3: Execute query
    const [rows] = await pool.query(sqlQuery);

    // Step 4: Send response
    res.json({
      success: true,
      sql: sqlQuery,
      rowCount: rows.length,
      results: rows,
    });
  } catch (err) {
    console.error("Error:", err.message);
    res.status(400).json({
      success: false,
      error: err.message || "An error occurred",
    });
  }
}
