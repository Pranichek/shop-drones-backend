import type { RequestHandler } from "express";
import { UnauthorizedError } from "../errors.js";
import type { TokenService } from "../services/auth/auth.types.js";
import { readAccessToken } from "../transport/cookies/auth-cookies.js";

export function createRequireAuth(tokens: TokenService): RequestHandler {
	return (req, res, next) => {
		const token = readAccessToken(req);
		if (!token) {
			throw new UnauthorizedError();
		}
		res.locals.userId = tokens.verifyAccess(token);
		next();
	};
}
