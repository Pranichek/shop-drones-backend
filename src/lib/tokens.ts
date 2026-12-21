import { createHash, randomUUID } from "node:crypto";
import jwt from "jsonwebtoken";
import type { TokenService } from "../services/auth/auth.types.js";
import { UnauthorizedError } from "../shared/errors.js";

export interface TokenServiceOptions {
	accessSecret: string;
	refreshSecret: string;
	emailSecret: string;
	accessTtlMs: number;
	refreshTtlMs: number;
	emailTtlMs: number;
}

export function createTokenService(options: TokenServiceOptions): TokenService {
	return {
		signAccess(userId) {
			const token = jwt.sign({}, options.accessSecret, {
				algorithm: "HS256",
				subject: String(userId),
				expiresIn: Math.floor(options.accessTtlMs / 1000),
			});

			return token;
		},
		signRefresh(userId) {
			const token = jwt.sign({ type: "refresh" }, options.refreshSecret, {
				algorithm: "HS256",
				subject: String(userId),
				expiresIn: Math.floor(options.refreshTtlMs / 1000),
				jwtid: randomUUID(),
			});
			return token;
		},
		signEmail(pendingId) {
			const token = jwt.sign({ type: "email" }, options.emailSecret, {
				algorithm: "HS256",
				subject: String(pendingId),
				expiresIn: Math.floor(options.emailTtlMs / 1000),
			});

			return token;
		},
		verifyAccess(token) {
			try {
				const payload = jwt.verify(token, options.accessSecret, {
					algorithms: ["HS256"],
				});

				if (
					typeof payload === "string" ||
					typeof payload.sub !== "string"
				) {
					throw new Error();
				}

				const userId = Number(payload.sub);
				if (!Number.isSafeInteger(userId) || userId <= 0) {
					throw new Error();
				}

				return userId;
			} catch {
				throw new UnauthorizedError();
			}
		},
		verifyRefresh(token) {
			try {
				const payload = jwt.verify(token, options.refreshSecret, {
					algorithms: ["HS256"],
				});

				if (
					typeof payload === "string" ||
					payload.type !== "refresh" ||
					typeof payload.sub !== "string"
				) {
					throw new Error();
				}

				const userId = Number(payload.sub);

				if (!Number.isSafeInteger(userId) || userId <= 0) {
					throw new Error();
				}

				return userId;
			} catch {
				throw new UnauthorizedError();
			}
		},

		verifyEmail(token) {
			try {
				const payload = jwt.verify(token, options.emailSecret, {
					algorithms: ["HS256"],
				});

				if (
					typeof payload === "string" ||
					payload.type !== "email" ||
					typeof payload.sub !== "string"
				) {
					throw new Error();
				}

				const pendingId = Number(payload.sub);

				if (!Number.isSafeInteger(pendingId) || pendingId <= 0) {
					throw new Error();
				}

				return pendingId;
			} catch {
				throw new UnauthorizedError();
			}
		},
		hash(token) {
			return createHash("sha256").update(token).digest("hex");
		},
	};
}
