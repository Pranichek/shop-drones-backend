import type { CookieOptions, Request, Response } from "express";
import type { AuthTokens } from "../../services/auth/auth.types.js";
import {
	AUTH_COOKIE,
	REFRESH_COOKIE_PATH,
} from "../../shared/constants/auth.js";

const DEFAULT_ACCESS_TTL_MS = 15 * 60 * 1000;
const DEFAULT_REFRESH_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export interface AuthCookieTtl {
	accessTtlMs: number;
	refreshTtlMs: number;
}

const base: CookieOptions = { httpOnly: true, sameSite: "lax" };
const access: CookieOptions = { ...base, path: "/" };
const refresh: CookieOptions = { ...base, path: REFRESH_COOKIE_PATH };

export function setAuthCookies(
	res: Response,
	tokens: AuthTokens,
	ttl: AuthCookieTtl = {
		accessTtlMs: DEFAULT_ACCESS_TTL_MS,
		refreshTtlMs: DEFAULT_REFRESH_TTL_MS,
	},
): void {
	res.cookie(AUTH_COOKIE.ACCESS, tokens.accessToken, {
		...access,
		maxAge: ttl.accessTtlMs,
	});
	res.cookie(AUTH_COOKIE.REFRESH, tokens.refreshToken, {
		...refresh,
		maxAge: ttl.refreshTtlMs,
	});
}

export function clearAuthCookies(res: Response): void {
	res.clearCookie(AUTH_COOKIE.ACCESS, access);
	res.clearCookie(AUTH_COOKIE.REFRESH, refresh);
}

export function readAccessToken(req: Request): string | undefined {
	const token: unknown = req.cookies?.[AUTH_COOKIE.ACCESS];
	return typeof token === "string" ? token : undefined;
}

export function readRefreshToken(req: Request): string | undefined {
	const token: unknown = req.cookies?.[AUTH_COOKIE.REFRESH];
	return typeof token === "string" ? token : undefined;
}
