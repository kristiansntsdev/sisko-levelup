import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "./generated/client";
import { createAuditLogExtension } from "./audit-log";

// Bump when prisma generate adds models the HMR-cached singleton would miss.
const ADAPTER_VERSION = 5;

function sslFromDatabaseUrl(url: URL) {
  const sslaccept = url.searchParams.get("sslaccept");
  if (sslaccept === "strict") return { rejectUnauthorized: true };
  if (sslaccept === "accept_invalid_certs")
    return { rejectUnauthorized: false };
  if (sslaccept) return true;
  if (url.hostname.includes("tidbcloud.com"))
    return { rejectUnauthorized: true };
  return undefined;
}

function createAdapter() {
  const url = new URL(process.env.DATABASE_URL!);
  const ssl = sslFromDatabaseUrl(url);
  return new PrismaMariaDb({
    host: url.hostname,
    port: Number(url.port) || 3306,
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.slice(1).split("?")[0],
    connectionLimit: 5,
    // Remote MySQL (Hostinger) memutus socket diam dan kadang putus sesaat;
    // daur ulang koneksi sebelum server memutusnya + jaga tetap hidup.
    idleTimeout: 60, // detik
    connectTimeout: 5000,
    acquireTimeout: 10000,
    minDelayValidation: 5000,
    keepAliveDelay: 10000, // > 0 = TCP keepalive aktif
    ...(ssl !== undefined ? { ssl } : {}),
  });
}

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
  adapterVersion?: number;
};

function getPrismaClient() {
  if (
    globalForPrisma.prisma &&
    globalForPrisma.adapterVersion === ADAPTER_VERSION
  ) {
    return globalForPrisma.prisma;
  }

  if (globalForPrisma.prisma) {
    void globalForPrisma.prisma.$disconnect();
  }

  const prisma = new PrismaClient({ adapter: createAdapter() });
  globalForPrisma.prisma = prisma;
  globalForPrisma.adapterVersion = ADAPTER_VERSION;
  return prisma;
}

const prismaBase = getPrismaClient();

// Catat semua operasi tulis (create/update/upsert/delete/...) ke app_log,
// lewat after() supaya tidak menambah latency request. Lihat lib/audit-log.ts.
export const db = prismaBase.$extends(createAuditLogExtension(prismaBase));
