import Redis from "@/lib/redis";

/**
 * @SET_CACHE
 * @param cacheTime
 * @param cacheKey
 * @param data
 * @returns
 */

export const setCache = async (
  cacheTime: number,
  cacheKey: string,
  data: any
) => {
  const redis = Redis.getInstance();
  await redis.set(cacheKey, data, { EX: cacheTime });
  return data;
};

/**
 * @GET_CACHE
 * @param cacheKey
 * @param data
 * @returns
 */

export const getCache = async (cacheKey: string) => {
  const redis = Redis.getInstance();
  const cachedResponse = redis.get(cacheKey);
  return cachedResponse;
};

/**
 * @CLEAR_ALL_CACHE
 */
export const clearCache = async () => {
  const redis = Redis.getInstance();
  await redis.flushAll();
};
