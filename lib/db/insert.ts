import type { DatabaseSync, SQLInputValue } from "node:sqlite";

/** Returns the id of the new row. */
export function insert(
  db: DatabaseSync,
  table: string,
  row: Record<string, SQLInputValue>,
) {
  const columns = Object.keys(row);
  const values = columns.map((column) => `:${column}`);
  const query = db.prepare(
    `INSERT INTO ${table} (${columns.join(", ")}) VALUES (${values.join(", ")})`,
  );
  return query.run(row).lastInsertRowid;
}
