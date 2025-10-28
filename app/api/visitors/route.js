import { NextResponse } from "next/server";
import Redis from "ioredis";

export const dynamic = "force-dynamic";

const createRedisClient = async () => {
  const host = process.env.REDIS_HOST || "localhost";
  const port = parseInt(process.env.REDIS_PORT || "6379");

  const client = new Redis({
    host,
    port,
    connectTimeout: 5000,
    commandTimeout: 5000,
    retryStrategy: (times) => {
      if (times > 3) {
        return null;
      }
      return Math.min(times * 200, 2000);
    },
    maxRetriesPerRequest: 3,
    lazyConnect: true,
    enableReadyCheck: true,
  });

  await client.connect();
  return client;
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
  let redis;
  try {
    redis = await createRedisClient();
    const clientIp = getClientIp(request);
    const ipKey = `visitor:ip:${clientIp}`;
    const countKey = "visitor:unique:count";

    // Check if Redis is writable by testing a simple write operation
    try {
      await redis.ping();
      const isNewVisitor = await redis.sadd(ipKey, clientIp);

      if (isNewVisitor) {
        await redis.incr(countKey);
      }

      const totalCount = await redis.get(countKey);

      return NextResponse.json({
        success: true,
        count: parseInt(totalCount || "0"),
        isNewVisitor: Boolean(isNewVisitor),
      });
    } catch (writeError) {
      // If write fails due to read-only, try to get current count
      if (writeError.message.includes("READONLY")) {
        console.warn("Error writing (readonly)", writeError.message);
        const totalCount = await redis.get(countKey);
        return NextResponse.json({
          success: true,
          count: parseInt(totalCount || "0"),
          isNewVisitor: false,
          readOnly: true,
        });
      }
      throw writeError;
    }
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
    if (redis) {
      redis.quit();
    }
  }
}

export async function GET() {
  let redis;
  try {
    redis = await createRedisClient();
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
    if (redis) {
      redis.quit();
    }
  }
}
