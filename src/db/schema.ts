import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core"

export const busPhotos = sqliteTable("busPhotos", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  fleetnum: integer("fleetnum").notNull(),
  route: text("route"),
  model: text("model").notNull(),
  year: integer("year").notNull(),
  url: text("url").notNull(),
})