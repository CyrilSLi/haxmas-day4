import { busPhotos } from "./schema"
import { eq, desc } from "drizzle-orm"
import { drizzle } from "drizzle-orm/d1"

export async function listPhotos(db: any) {
  return await drizzle(db).select().from(busPhotos).orderBy(desc(busPhotos.fleetnum)).all()
}

export async function getById(db: any, id: number) {
  return await drizzle(db).select().from(busPhotos).where(eq(busPhotos.id, id)).get()
}

export async function listByModel(db: any, model: string) {
  return await drizzle(db).select().from(busPhotos).where(eq(busPhotos.model, model)).orderBy(desc(busPhotos.fleetnum)).all()
}

export async function addPhoto(db: any, fleetnum: number, route: string | null, model: string, year: number, url: string) {
  const res = await drizzle(db).insert(busPhotos).values({
    fleetnum,
    route,
    model,
    year,
    url,
  }).run()
  return { id: Number(res.meta.last_row_id) }
}

export async function updateInfo(db: any, id: number, fleetnum: number, route: string | null, model: string, year: number) {
  const res = await drizzle(db).update(busPhotos)
    .set({ fleetnum, route, model, year })
    .where(eq(busPhotos.id, id))
    .run()
  return { changes: res.meta.changes }
}

export async function replaceURL(db: any, id: number, url: string | null) {
  const res = await drizzle(db).update(busPhotos)
    .set({ url: url || "https://www.wtlivewpg.com/Files/Icons/404.png" })
    .where(eq(busPhotos.id, id))
    .run()
  return { changes: res.meta.changes }
}

export async function deletePhoto(db: any, id: number) {
  const res = await drizzle(db).delete(busPhotos).where(eq(busPhotos.id, id)).run()
  return { changes: res.meta.changes }
}