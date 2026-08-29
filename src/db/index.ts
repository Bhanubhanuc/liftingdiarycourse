import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

import { relations } from "./schema";

export const db = drizzle({
  client: neon(process.env.DATABASE_URL!),
  relations,
});
