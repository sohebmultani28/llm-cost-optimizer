
import { Redis } from "@upstash/redis";

let redis: Redis | null = null;

function getRedis(): Redis {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    throw new Error("Upstash Redis environment variables are missing.");
  }

  if (redis === null) {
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
local currentValue = redis.call("GET", KEYS[1])

if not currentValue then
  return 0
end

local current = tonumber(currentValue)
local amount = tonumber(ARGV[1])
local ttl = tonumber(ARGV[2])

local updated = math.max(0, current - amount)

redis.call("SET", KEYS[1], updated, "EX", ttl)

return updated
`;

function getIndiaDate(): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;

  if (!year || !month || !day) {
    throw new Error("Unable to determine India date.");
  }

  return `${year}-${month}-${day}`;
}

function getDailyKey(): string {
  return `tokenwise:gemini:spend:${getIndiaDate()}`;
}

function toMicroDollars(amountUsd: number): number {
  if (!Number.isFinite(amountUsd) || amountUsd <= 0) {
    throw new Error("Amount must be a positive finite number.");
  }

  return Math.ceil(amountUsd * MICRO_DOLLARS);
}

export async function reserveDailyBudget(amountUsd: number) {
  const amount = toMicroDollars(amountUsd);
  const limit = DAILY_LIMIT_USD * MICRO_DOLLARS;
  const key = getDailyKey();

  const rawResult: unknown = await getRedis().eval(
    RESERVE_SCRIPT,
    [key],
    [amount, limit, KEY_TTL_SECONDS]
  );

  if (!Array.isArray(rawResult) || rawResult.length < 2) {
    throw new Error("Invalid Redis budget reservation response.");
  }

  const allowedValue = Number(rawResult[0]);
  const currentValue = Number(rawResult[1]);

  if (
    !Number.isFinite(allowedValue) ||
    !Number.isFinite(currentValue)
  ) {
    throw new Error("Invalid values returned by Redis.");
  }

  return {
    allowed: allowedValue === 1,
    currentUsd: currentValue / MICRO_DOLLARS,
    key,
  };
}

export async function refundDailyBudget(
  reservationKey: string,
  amountUsd: number
): Promise<void> {
  if (
    !/^tokenwise:gemini:spend:\d{4}-\d{2}-\d{2}$/.test(reservationKey)
  ) {
    throw new Error("Invalid budget reservation key.");
  }

  const amount = toMicroDollars(amountUsd);

  await getRedis().eval(
    REFUND_SCRIPT,
    [reservationKey],
    [amount, KEY_TTL_SECONDS]
  );
}
