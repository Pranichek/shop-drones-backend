import { createHash, randomUUID } from "node:crypto";
import jwt from "jsonwebtoken";
import type { TokenService } from "../services/auth/auth.types.js";
import { UnauthorizedError } from "../shared/errors.js";

type TokenKind = "access" | "refresh" | "email";

export interface TokenServiceOptions {
	accessSecret: string;
	refreshSecret: string;
	emailSecret: string;
	accessTtlMs: number;
	refreshTtlMs: number;
	emailTtlMs: number;
}

export function createTokenService(options: TokenServiceOptions): TokenService {
	function sign(
		id: number,
		type: TokenKind,
		secret: string,
		ttlMs: number,
	): string {
		return jwt.sign({ type }, secret, {
			algorithm: "HS256",
			subject: String(id),
			expiresIn: Math.floor(ttlMs / 1000),
			jwtid: randomUUID(),
		});
	}

	function verify(token: string, type: TokenKind, secret: string): number {
		try {
			const payload = jwt.verify(token, secret, {
				algorithms: ["HS256"],
			});
			if (
				typeof payload === "string" ||
				payload.type !== type ||
				typeof payload.sub !== "string"
			) {
				throw new Error();
			}
			const id = Number(payload.sub);
			if (!Number.isSafeInteger(id) || id <= 0) {
				throw new Error();
			}
			return id;
		} catch {
			throw new UnauthorizedError();
		}
	}

	return {
		signAccess: (userId) =>
			sign(userId, "access", options.accessSecret, options.accessTtlMs),
		signRefresh: (userId) =>
			sign(
				userId,
				"refresh",
				options.refreshSecret,
				options.refreshTtlMs,
			),
		signEmail: (pendingId) =>
			sign(pendingId, "email", options.emailSecret, options.emailTtlMs),
		verifyAccess: (token) => verify(token, "access", options.accessSecret),
		verifyRefresh: (token) =>
			verify(token, "refresh", options.refreshSecret),
		verifyEmail: (token) => verify(token, "email", options.emailSecret),
		hash: (token) => createHash("sha256").update(token).digest("hex"),
	};
}
