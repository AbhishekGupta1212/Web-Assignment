import { pool } from "@/lib/db";

// Named export for GET method
export async function GET() {
  try {
    const [rows] = await pool.query("SELECT 1 AS ok");
    return new Response(
      JSON.stringify({ success: true, result: rows }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
