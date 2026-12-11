import axios, { AxiosError } from "axios";

const API_URL = `${process.env.NEXT_PUBLIC_STRAPI_URL}/api`;

interface CacheEntry {
    data: any;
    expiry: number;
}

const serverCache = new Map<string, CacheEntry>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes TTL

export const getServices = async (url: string, params?: any) => {
    const isServer = typeof window === 'undefined';
    let cacheKey = "";

    if (isServer) {
        cacheKey = `${url}:${JSON.stringify(params || {})}`;
        const cached = serverCache.get(cacheKey);
        const now = Date.now();
        if (cached && cached.expiry > now) {
            return cached.data;
        }
    }

    try {
        const response = await axios.get(`${API_URL}${url}`, { params });

        const result = {
            isSuccess: true,
            statusCode: response.status,
            data: response.data,
            message: null,
        };

        if (isServer) {
            serverCache.set(cacheKey, {
                data: result,
                expiry: Date.now() + CACHE_TTL,
            });
        }

        return result;
    } catch (e: unknown) {
        if (e instanceof AxiosError) {
            return {
                isSuccess: false,
                statusCode: e?.response?.status,
                data: null,
                message: e?.response?.data?.error,
            }
        }
        return {
            isSuccess: false,
            statusCode: 500,
            data: null,
            message: "Something went wrong",
        }
    }
}