import type { CookieOptions, Request, Response } from "express";
import { config } from "../../config.js";
import type { AuthTokens } from "../../services/auth/auth.types.js";
import { AUTH_COOKIES, COOKIE_PATHS } from "../../shared/constants.js";

const base: CookieOptions = {
	httpOnly: true,
	sameSite: "lax",
	secure: config.isProduction,
};
const access: CookieOptions = { ...base, path: COOKIE_PATHS.ACCESS };
const refresh: CookieOptions = { ...base, path: COOKIE_PATHS.REFRESH };

export function setAuthCookies(res: Response, tokens: AuthTokens): void {
	res.cookie(AUTH_COOKIES.ACCESS, tokens.accessToken, {
		...access,
		maxAge: config.jwt.accessTtlMs,
	});
	res.cookie(AUTH_COOKIES.REFRESH, tokens.refreshToken, {
		...refresh,
		maxAge: config.jwt.refreshTtlMs,
	});
}

export function clearAuthCookies(res: Response): void {
	res.clearCookie(AUTH_COOKIES.ACCESS, access);
	res.clearCookie(AUTH_COOKIES.REFRESH, refresh);
}

export function readAccessToken(req: Request): string | undefined {
	const token: unknown = req.cookies?.[AUTH_COOKIES.ACCESS];
	return typeof token === "string" ? token : undefined;
}

export function readRefreshToken(req: Request): string | undefined {
	const token: unknown = req.cookies?.[AUTH_COOKIES.REFRESH];
	return typeof token === "string" ? token : undefined;
}
