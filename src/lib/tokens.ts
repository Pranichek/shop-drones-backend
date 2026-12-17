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

interface SignParams {
	subjectId: number;
	type: TokenKind;
	secret: string;
	ttlMs: number;
}

interface VerifyParams {
	token: string;
	type: TokenKind;
	secret: string;
}

export function createTokenService(options: TokenServiceOptions): TokenService {
	function sign({ subjectId, type, secret, ttlMs }: SignParams): string {
		return jwt.sign({ type }, secret, {
			algorithm: "HS256",
			subject: String(subjectId),
			expiresIn: Math.floor(ttlMs / 1000),
			jwtid: randomUUID(),
		});
	}

	function verify({ token, type, secret }: VerifyParams): number {
		try {
			const data = jwt.verify(token, secret, { algorithms: ["HS256"] });
			if (
				typeof data === "string" ||
				data.type !== type ||
				typeof data.sub !== "string"
			) {
				throw new Error();
			}
			const subjectId = Number(data.sub);
			if (!Number.isSafeInteger(subjectId) || subjectId <= 0) {
				throw new Error();
			}
			return subjectId;
		} catch {
			throw new UnauthorizedError();
		}
	}

	return {
		signAccess: (userId) =>
			sign({
				subjectId: userId,
				type: "access",
				secret: options.accessSecret,
				ttlMs: options.accessTtlMs,
			}),
		signRefresh: (userId) =>
			sign({
				subjectId: userId,
				type: "refresh",
				secret: options.refreshSecret,
				ttlMs: options.refreshTtlMs,
			}),
		signEmail: (pendingId) =>
			sign({
				subjectId: pendingId,
				type: "email",
				secret: options.emailSecret,
				ttlMs: options.emailTtlMs,
			}),
		verifyAccess: (token) =>
			verify({
				token,
				type: "access",
				secret: options.accessSecret,
			}),
		verifyRefresh: (token) =>
			verify({
				token,
				type: "refresh",
				secret: options.refreshSecret,
			}),
		verifyEmail: (token) =>
			verify({
				token,
				type: "email",
				secret: options.emailSecret,
			}),
		hash: (token) => createHash("sha256").update(token).digest("hex"),
	};
}
