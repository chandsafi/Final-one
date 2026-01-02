import { drizzle } from "drizzle-orm/d1";

export function getDB(env: any) {
  return drizzle(env.DB);
}
