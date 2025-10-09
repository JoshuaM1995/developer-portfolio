import { NextResponse } from "next/server";
import Redis from "ioredis";

export const dynamic = "force-dynamic";

const getRedisClient = () => {
  const host = process.env.REDIS_HOST || "localhost";
  const port = parseInt(process.env.REDIS_PORT || "6379");

  return new Redis({
    host,
    port,
    connectTimeout: 3000,
    commandTimeout: 3000,
    retryStrategy: (times) => {
      if (times > 3) {
        return null;
      }
      return Math.min(times * 50, 2000);
    },
    maxRetriesPerRequest: 3,
    lazyConnect: false,
    enableOfflineQueue: false,
  });
};

const getClientIp = (request) => {
  const cfConnectingIp = request.headers.get("cf-connecting-ip");
  const xForwardedFor = request.headers.get("x-forwarded-for");
  const xRealIp = request.headers.get("x-real-ip");
  const trueClientIp = request.headers.get("true-client-ip");

  let clientIp = "unknown";

  if (cfConnectingIp) {
    clientIp = cfConnectingIp;
  } else if (trueClientIp) {
    clientIp = trueClientIp;
  } else if (xRealIp) {
    clientIp = xRealIp;
  } else if (xForwardedFor) {
    clientIp = xForwardedFor.split(",")[0].trim();
  }

  return clientIp;
};

export async function POST(request) {
  const redis = getRedisClient();

  try {
    const clientIp = getClientIp(request);
    const ipKey = `visitor:ip:${clientIp}`;
    const countKey = "visitor:unique:count";

    const isNewVisitor = await redis.sadd(ipKey, clientIp);

    if (isNewVisitor) {
      await redis.incr(countKey);
      await redis.expire(ipKey, 60 * 60 * 24 * 30);
    }

    const totalCount = await redis.get(countKey);

    return NextResponse.json({
      success: true,
      count: parseInt(totalCount || "0"),
      isNewVisitor: Boolean(isNewVisitor),
    });
  } catch (error) {
    console.error("Redis error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to track visitor",
        error: error.message,
      },
      { status: 500 }
    );
  } finally {
    redis.disconnect();
  }
}

export async function GET() {
  const redis = getRedisClient();

  try {
    const count = await redis.get("visitor:unique:count");

    return NextResponse.json({
      success: true,
      count: parseInt(count || "0"),
    });
  } catch (error) {
    console.error("Redis error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to get visitor count",
        error: error.message,
      },
      { status: 500 }
    );
  } finally {
    redis.disconnect();
  }
}
