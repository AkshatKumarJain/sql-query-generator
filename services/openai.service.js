import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateSQLQuery(database, table, userQuery) {
  const prompt = `
You are an expert SQL query generator.
Generate a safe and optimized SQL query that satisfies the user's request.
You can also use indexing whenever there is definite need.
Database name: ${database}
Table name: ${table}
Rules:
- give optimized mysql query.
- Do not add comments, markdown, or explanations.
- Output only raw SQL.
- Don't use indexing everywhere use only it is very necessary.
- if there is something you are unable to do tell user that you cannot do this and not other errors.

User request: "${userQuery}"

SQL:
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0,
  });

  return response.choices[0].message.content.trim();
}
