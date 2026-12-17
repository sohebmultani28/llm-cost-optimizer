
import { Redis } from "@upstash/redis";

let redis: Redis | null = null;

function getRedis() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    throw new Error("Upstash Redis environment variables are missing.");
  }

  if (!redis) {
    redis = new Redis({ url, token });
  }

  return redis;
}

const DAILY_LIMIT_USD = 5;
const MICRO_DOLLARS = 1_000_000;
const KEY_TTL_SECONDS = 172800;

const RESERVE_SCRIPT = `
local current = tonumber(redis.call("GET", KEYS[1]) or "0")
local amount = tonumber(ARGV[1])
local limit = tonumber(ARGV[2])
local ttl = tonumber(ARGV[3])

if current + amount > limit then
  return {0, current}
end

local updated = current + amount
redis.call("SET", KEYS[1], updated, "EX", ttl)
return {1, updated}
`;

const REFUND_SCRIPT = `
local current = tonumber(redis.call("GET", KEYS[1]) or "0")
local amount = tonumber(ARGV[1])
local updated = math.max(0, current - amount)

redis.call("SET", KEYS[1], updated, "EX", ARGV[2])
return updated
`;

function getDailyKey() {
  const date = new Date().toISOString().slice(0, 10);
  return `tokenwise:gemini:spend:${date}`;
}

export async function reserveDailyBudget(amountUsd: number) {
  const amount = Math.ceil(amountUsd * MICRO_DOLLARS);
  const limit = DAILY_LIMIT_USD * MICRO_DOLLARS;

  const result = await getRedis().eval<number[]>(
    RESERVE_SCRIPT,
    [getDailyKey()],
    [amount, limit, KEY_TTL_SECONDS]
  );

  return {
    allowed: Number(result[0]) === 1,
    currentUsd: Number(result[1]) / MICRO_DOLLARS,
  };
}

export async function refundDailyBudget(amountUsd: number) {
  const amount = Math.ceil(amountUsd * MICRO_DOLLARS);

  await getRedis().eval(
    REFUND_SCRIPT,
    [getDailyKey()],
    [amount, KEY_TTL_SECONDS]
  );
}
