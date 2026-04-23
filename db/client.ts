import { Pool } from "@neondatabase/serverless";
// import { drizzle } from "drizzle-orm/neon-serverless";
// import * as schema from "./schema.ts";
import { Pool } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-serverless";
import * as schema from "./schema.ts";

// const databaseUrl = process.env.DATABASE_URL;
const databaseUrl = process.env.DATABASE_URL;
const storeDriver = process.env.STORE_DRIVER;

// if (!databaseUrl) {
//   throw new Error(
//     "DATABASE_URL is required for PostgreSQL store. Set DATABASE_URL or switch STORE_DRIVER=json.",
//   );
// }
if (storeDriver === "postgres" && !databaseUrl) {
  throw new Error(
    "DATABASE_URL is required for PostgreSQL store. Set DATABASE_URL or switch STORE_DRIVER=json.",
  );
}

// const pool = new Pool({ connectionString: databaseUrl });

// export const db = drizzle({ client: pool, schema });
// // 
export const db = storeDriver === "postgres" && databaseUrl
  ? drizzle({ client: new Pool({ connectionString: databaseUrl }), schema })
  : (null as any);