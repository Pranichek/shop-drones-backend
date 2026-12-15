import type { RequestHandler } from "express";
import { UnauthorizedError } from "../../errors.js";
import type { AuthService } from "../../services/auth/auth.types.js";
import {
	type AuthCookieTtl,
	clearAuthCookies,
	readRefreshToken,
	setAuthCookies,
} from "../cookies/auth-cookies.js";
import type { LoginRequest, RegisterRequest } from "../dto/auth/requests.js";
import type { AuthUserResponse } from "../dto/auth/responses.js";
import type { MessageResponse, NoParams } from "../dto/common.js";

export interface AuthHandlers {
	register: RequestHandler<NoParams, AuthUserResponse, RegisterRequest>;
	login: RequestHandler<NoParams, { user: AuthUserResponse }, LoginRequest>;
	refresh: RequestHandler<NoParams, MessageResponse>;
	me: RequestHandler<NoParams, AuthUserResponse>;
	logout: RequestHandler<NoParams, MessageResponse>;
}

export function createAuthHandlers(
	service: AuthService,
	cookieTtl?: AuthCookieTtl,
): AuthHandlers {
	return {
		async register(req, res) {
			const user = await service.register(req.body);
			res.status(201).json(user);
		},
		async login(req, res) {
			const result = await service.login(req.body);
			setAuthCookies(res, result, cookieTtl);
			res.status(200).json({ user: result.user });
		},
		async refresh(req, res) {
			const token = readRefreshToken(req);
			if (!token) {
				throw new UnauthorizedError();
			}
			const tokens = await service.refresh(token);
			setAuthCookies(res, tokens, cookieTtl);
			res.status(200).json({ message: "Tokens updated" });
		},
		async me(_req, res) {
			const userId = res.locals.userId;
			if (userId === undefined) {
				throw new UnauthorizedError();
			}
			const user = await service.me(userId);
			res.status(200).json(user);
		},
		async logout(req, res) {
			await service.logout(readRefreshToken(req));
			clearAuthCookies(res);
			res.status(200).json({ message: "successfully logged out" });
		},
	};
}
