import dns from "node:dns";
import { MongoClient, type Db, type Collection, type Document, type IndexDescription } from "mongodb";
import { getEnv } from "./env";

const globalForMongo = globalThis as typeof globalThis & { __portfolioMongo?: MongoClient };
let dnsConfigured = false;
function configureSrvDns(uri: string) {
  if (!dnsConfigured && uri.startsWith("mongodb+srv://")) {
    dns.setServers(["1.1.1.1", "8.8.8.8"]);
    dnsConfigured = true;
  }
}
export function getMongoClient() {
  if (!globalForMongo.__portfolioMongo) {
    const uri = getEnv().MONGODB_URI;
    configureSrvDns(uri);
    globalForMongo.__portfolioMongo = new MongoClient(uri);
  }
  return globalForMongo.__portfolioMongo;
}
export function getDb(): Db { return getMongoClient().db(getEnv().MONGODB_DB); }
export async function ensureIndexes() {
  const db = getDb();
  const indexes: [string, IndexDescription[]][] = [
    ["projects", [{ key: { slug: 1 }, unique: true }, { key: { order: 1 } }]],
    ["skills", [{ key: { order: 1 } }]],
    ["messages", [{ key: { createdAt: -1 } }, { key: { read: 1 } }]],
    ["settings", [{ key: { key: 1 }, unique: true }]],
  ];
  await Promise.all(indexes.map(([name, specs]) => db.collection(name).createIndexes(specs)));
}
export type ProjectDocument = { slug: string; title: string; summary: string; published: boolean; order: number; tech: string[]; imageUrl?: string; liveUrl?: string; sourceUrl?: string; createdAt: Date; updatedAt: Date };
export type SkillDocument = { name: string; summary: string; skills: string[]; order: number; updatedAt: Date };
export type ProfileDocument = { key: "profile"; name: string; role: string; bio: string; location: string; email: string; portraitUrl?: string; cvUrl?: string; updatedAt: Date };
export type MessageDocument = { name: string; email: string; subject?: string; body: string; read: boolean; createdAt: Date };
export type SettingsDocument = { key: "settings"; siteTitle: string; contactEmail: string; openToWork: boolean; updatedAt: Date };
export function collections() { const db = getDb(); return { projects: db.collection<ProjectDocument>("projects"), skills: db.collection<SkillDocument>("skills"), profile: db.collection<ProfileDocument>("profile"), messages: db.collection<MessageDocument>("messages"), settings: db.collection<SettingsDocument>("settings") }; }
export type TypedCollection<T extends Document> = Collection<T>;
