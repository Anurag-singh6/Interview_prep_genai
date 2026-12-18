const Redis = require("ioredis");

const redisOptions = {
  password: process.env.REDIS_PASSWORD || undefined,
  lazyConnect: true,
  maxRetriesPerRequest: 1,
  enableOfflineQueue: false,
  retryStrategy(times) {
    return times <= 3 ? 250 * times : null;
  },
};

const redis = process.env.REDIS_URL
  ? new Redis(process.env.REDIS_URL, redisOptions)
  : new Redis({
      host: process.env.REDIS_HOST || "127.0.0.1",
      port: Number(process.env.REDIS_PORT || 6379),
      ...redisOptions,
    });

let redisAvailable = false;
const inMemoryBlacklist = new Map();

redis.on("connect", () => {
  redisAvailable = true;
  console.log("Connected to Redis.");
});

redis.on("ready", () => {
  redisAvailable = true;
});

redis.on("error", () => {
  redisAvailable = false;
  // Redis is optional. This listener prevents ioredis connection errors
  // from becoming unhandled process errors; the memory fallback is used.
});

redis.on("close", () => {
  redisAvailable = false;
});

function blacklistKey(jti) {
  return `blacklist:${jti}`;
}

async function addToBlacklist(jti, ttlSeconds) {
  const expiresAt = Date.now() + ttlSeconds * 1000;
  inMemoryBlacklist.set(jti, expiresAt);

  if (!jti || ttlSeconds <= 0) return;

  try {
    if (!redis.status || redis.status === "end") return;
    if (redis.status === "wait") await redis.connect().catch(() => null);
    if (redis.status === "ready") {
      await redis.set(blacklistKey(jti), "1", "EX", ttlSeconds);
    }
  } catch {
    redisAvailable = false;
  }
}

async function isBlacklisted(jti) {
  if (!jti) return false;

  const expiresAt = inMemoryBlacklist.get(jti);
  if (expiresAt) {
    if (expiresAt > Date.now()) return true;
    inMemoryBlacklist.delete(jti);
  }

  if (!redisAvailable) return false;

  try {
    return (await redis.exists(blacklistKey(jti))) === 1;
  } catch {
    redisAvailable = false;
    return false;
  }
}

module.exports = { redis, addToBlacklist, isBlacklisted };
