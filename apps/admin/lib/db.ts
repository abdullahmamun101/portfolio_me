import dns from "node:dns";
import { MongoClient, type Db, type Collection, type Document, type IndexDescription } from "mongodb";
import { getEnv } from "./env";

const globalForMongo = globalThis as typeof globalThis & { __portfolioMongo?: MongoClient };
let dnsConfigured = false;
const atlasHosts = [
  "ac-auijclr-shard-00-00.dkmvlt8.mongodb.net:27017",
  "ac-auijclr-shard-00-01.dkmvlt8.mongodb.net:27017",
  "ac-auijclr-shard-00-02.dkmvlt8.mongodb.net:27017",
];
function configureSrvDns(uri: string) {
  if (!dnsConfigured && uri.startsWith("mongodb+srv://")) {
    dns.setServers(["1.1.1.1", "8.8.8.8"]);
    dnsConfigured = true;
  }
}
function driverUri(uri: string) {
  if (!uri.startsWith("mongodb+srv://") || !uri.includes("bazardor.dkmvlt8.mongodb.net")) return uri;
  const parsed = new URL(uri);
  const options = new URLSearchParams(parsed.search);
  options.set("tls", "true");
  options.set("replicaSet", "atlas-mvbkyk-shard-0");
  options.set("authSource", "admin");
  const credentials = parsed.username ? `${parsed.username}:${parsed.password}@` : "";
  const database = parsed.pathname && parsed.pathname !== "/" ? parsed.pathname : "/";
  return `mongodb://${credentials}${atlasHosts.join(",")}${database}?${options.toString()}`;
}
export function getMongoClient() {
  if (!globalForMongo.__portfolioMongo) {
    const uri = getEnv().MONGODB_URI;
    configureSrvDns(uri);
    globalForMongo.__portfolioMongo = new MongoClient(driverUri(uri));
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
export type ProjectDocument = { _id?: import("mongodb").ObjectId; slug: string; title: string; summary: string; description?: string; category: "full-stack" | "frontend"; published: boolean; featured: boolean; order: number; tech: string[]; imageUrl?: string; gallery?: string[]; liveUrl?: string; sourceUrl?: string; createdAt: Date; updatedAt: Date };
export type SkillDocument = { _id?: import("mongodb").ObjectId; name: string; summary: string; skills: string[]; level?: number; icon?: string; group?: string; order: number; updatedAt: Date };
export type ProfileDocument = { _id?: import("mongodb").ObjectId; key: "profile"; name: string; role: string; bio: string; location: string; email: string; socialLinks?: { label: string; href: string }[]; portraitUrl?: string; cvUrl?: string; education?: { title: string; school: string }[]; processSteps?: { label: string; week: number; span: number; tone: string }[]; openToWork?: boolean; updatedAt: Date };
export type MessageDocument = { _id?: import("mongodb").ObjectId; name: string; email: string; subject?: string; body: string; read: boolean; createdAt: Date };
export type SettingsDocument = { _id?: import("mongodb").ObjectId; key: "settings"; siteTitle: string; description?: string; contactEmail: string; openToWork: boolean; socialLinks?: { label: string; href: string }[]; navigationLabels?: Record<string, string>; maintenance?: boolean; updatedAt: Date };
export function collections() { const db = getDb(); return { projects: db.collection<ProjectDocument>("projects"), skills: db.collection<SkillDocument>("skills"), profile: db.collection<ProfileDocument>("profile"), messages: db.collection<MessageDocument>("messages"), settings: db.collection<SettingsDocument>("settings") }; }
export type TypedCollection<T extends Document> = Collection<T>;
