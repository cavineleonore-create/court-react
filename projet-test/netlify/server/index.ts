import type { Config } from "@netlify/server";
import { asc, eq, ilike } from "drizzle-orm";
import { scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { db } from "../../db/index.js";
import { cats, users } from "../../db/schema.js";

const scrypt = promisify(scryptCallback) as (password: string, salt: Buffer, keylen: number) => Promise<Buffer>;

type CatRow = typeof cats.$inferSelect;
type CatInput = Omit<CatRow, "id">;

// Même format que celui renvoyé par json-server (rarete absente si vide)
function toCat(row: CatRow) {
  const { rarete, ...rest } = row;
  return rarete == null ? rest : { ...rest, rarete };
}

function json(data: unknown, status = 200) {
  return Response.json(data, { status });
}

function parseCat(body: unknown): CatInput | null {
  if (typeof body !== "object" || body === null) return null;
  const b = body as Record<string, unknown>;
  const nom = typeof b.nom === "string" ? b.nom.trim() : "";
  const niveau = Number(b.niveau);
  if (!nom || nom.length > 200 || !Number.isFinite(niveau)) return null;
  const image = typeof b.image === "string" ? b.image.slice(0, 500) : "";
  const rarete = typeof b.rarete === "string" && b.rarete ? b.rarete.slice(0, 100) : null;
  return { nom, niveau: Math.round(niveau), image, rarete, estCapturer: b.estCapturer === true };
}

async function readJson(req: Request): Promise<unknown> {
  try {
    return await req.json();
  } catch {
    return null;
  }
}

async function verifyPassword(password: string, stored: string) {
  const [saltHex, hashHex] = stored.split(":");
  if (!saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, "hex");
  const actual = await scrypt(password, Buffer.from(saltHex, "hex"), expected.length);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

async function handleLogin(req: Request) {
  const { username, password } = ((await readJson(req)) ?? {}) as Record<string, unknown>;
  if (
    typeof username !== "string" ||
    typeof password !== "string" ||
    username.length > 150 ||
    password.length > 1024
  ) {
    return json({ message: "Identifiants manquants ou invalides." }, 400);
  }

  const [user] = await db.select().from(users).where(eq(users.username, username)).limit(1);
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return json({ authenticated: false }, 401);
  }

  return json({ authenticated: true, user: { id: user.id, username: user.username } });
}

async function handleCats(req: Request, url: URL, idParam?: string) {
  if (idParam === undefined) {
    if (req.method === "GET") {
      const term = url.searchParams.get("nom_like")?.trim();
      const query = db.select().from(cats);
      const rows = term
        ? await query.where(ilike(cats.nom, `%${term.replace(/[\\%_]/g, "\\$&")}%`)).orderBy(asc(cats.id))
        : await query.orderBy(asc(cats.id));
      return json(rows.map(toCat));
    }

    if (req.method === "POST") {
      const input = parseCat(await readJson(req));
      if (!input) return json({ message: "Données du chat invalides." }, 400);
      const [created] = await db.insert(cats).values(input).returning();
      return json(toCat(created), 201);
    }

    return json({ message: "Méthode non autorisée." }, 405);
  }

  const id = Number(idParam);
  if (!Number.isInteger(id) || id <= 0) return json({}, 404);

  if (req.method === "GET") {
    const [row] = await db.select().from(cats).where(eq(cats.id, id)).limit(1);
    return row ? json(toCat(row)) : json({}, 404);
  }

  if (req.method === "PUT" || req.method === "PATCH") {
    const input = parseCat(await readJson(req));
    if (!input) return json({ message: "Données du chat invalides." }, 400);
    const [updated] = await db.update(cats).set(input).where(eq(cats.id, id)).returning();
    return updated ? json(toCat(updated)) : json({}, 404);
  }

  if (req.method === "DELETE") {
    const [deleted] = await db.delete(cats).where(eq(cats.id, id)).returning({ id: cats.id });
    return deleted ? json({}) : json({}, 404);
  }

  return json({ message: "Méthode non autorisée." }, 405);
}

export default async (req: Request) => {
  const url = new URL(req.url);
  const segments = url.pathname.replace(/^\/api\/?/, "").split("/").filter(Boolean);

  try {
    if (segments[0] === "login" && segments.length === 1) {
      return req.method === "POST" ? await handleLogin(req) : json({ message: "Méthode non autorisée." }, 405);
    }

    if (segments[0] === "cats" && segments.length <= 2) {
      return await handleCats(req, url, segments[1]);
    }

    return json({ message: "Route API introuvable." }, 404);
  } catch (error) {
    console.error("Erreur API", error);
    return json({ message: "Erreur interne du serveur." }, 500);
  }
};

export const config: Config = {
  path: ["/api", "/api/*"],
};
