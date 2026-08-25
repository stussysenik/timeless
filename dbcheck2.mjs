import Database from "better-sqlite3";

const db = new Database("data/timeless.db");
// mirror getDb(): apply schema, migrate, seed (loadCars order)
const { loadCars } = await import("./src/data/database.ts");
