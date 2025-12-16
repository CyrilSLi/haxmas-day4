import { Hono } from "hono"
import { listPhotos, getById, listByModel, addPhoto, updateInfo, replaceURL, deletePhoto } from "./db/queries"

const app = new Hono()

app.get("/photos", async (c) => c.json(await listPhotos(c.env.DB)))

app.get("/photos/:id", async (c) => {
  const id = Number(c.req.param("id"))
  if (!Number.isFinite(id)) {
    return c.json({ error: "Invalid ID" }, 400)
  }
  return c.json(await getById(c.env.DB, id))
})

app.get("/photos/model/:model", async (c) => {
  const model = c.req.param("model")
  return c.json(await listByModel(c.env.DB, model))
})

app.post("/photos", async (c) => {
  const body = await c.req.json().catch(() => null)
  const info = {
    fleetnum: Number(body?.fleetnum ?? NaN),
    route: body?.route ?? "Not in Service",
    model: body?.model ?? null,
    year: Number(body?.year ?? NaN),
    url: body?.url ?? null
  }
  for (const [k, v] of Object.entries(info)) {
    if (v === null || Number.isNaN(v)) {
      return c.json({ error: "Invalid or missing " + k }, 400)
    }
  }
  return c.json(await addPhoto(c.env.DB, info.fleetnum, info.route, info.model, info.year, info.url), 201)
})

app.post("/photos/:id/info", async (c) => {
  const id = Number(c.req.param("id"))
  if (!Number.isFinite(id)) {
    return c.json({ error: "Invalid ID" }, 400)
  }
  const body = await c.req.json().catch(() => null)
  const info = {
    fleetnum: Number(body?.fleetnum ?? NaN),
    route: body?.route ?? "Not in Service",
    model: body?.model ?? null,
    year: Number(body?.year ?? NaN),
  }
  for (const [k, v] of Object.entries(info)) {
    if (v === null || Number.isNaN(v)) {
      return c.json({ error: "Invalid or missing " + k }, 400)
    }
  }
  return c.json(await updateInfo(c.env.DB, id, info.fleetnum, info.route, info.model, info.year))
})

app.post("/photos/:id/url", async (c) => {
  const id = Number(c.req.param("id"))
  if (!Number.isFinite(id)) {
    return c.json({ error: "Invalid ID" }, 400)
  }
  const body = await c.req.json().catch(() => null)
  const url = body?.url ?? null
  return c.json(await replaceURL(c.env.DB, id, url))
})

app.delete("/photos/:id", async (c) => {
  const id = Number(c.req.param("id"))
  if (!Number.isFinite(id)) {
    return c.json({ error: "Invalid ID" }, 400)
  }
  return c.json(await deletePhoto(c.env.DB, id))
})

export default app