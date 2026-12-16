import type { RequestHandler } from "express";
import type { ParamsDictionary } from "express-serve-static-core";
import type { AuthService } from "../../services/auth/auth.types.js";
import { UnauthorizedError } from "../../shared/errors.js";
import {
	clearAuthCookies,
	readRefreshToken,
	setAuthCookies,
} from "../cookies/auth-cookies.js";
import type { LoginRequest, RegisterRequest } from "../dto/auth/requests.js";
import type { AuthUserResponse } from "../dto/auth/responses.js";
import type { MessageResponse } from "../dto/common.js";

export interface AuthHandlers {
	register: RequestHandler<
		ParamsDictionary,
		AuthUserResponse,
		RegisterRequest
	>;
	login: RequestHandler<ParamsDictionary, AuthUserResponse, LoginRequest>;
	refresh: RequestHandler<ParamsDictionary, MessageResponse>;
	me: RequestHandler<ParamsDictionary, AuthUserResponse>;
	logout: RequestHandler<ParamsDictionary, MessageResponse>;
}

export function createAuthHandlers(service: AuthService): AuthHandlers {
	return {
		async register(req, res) {
			const result = await service.register(req.body);
			setAuthCookies(res, result);
			res.status(201).json(result.user);
		},
		async login(req, res) {
			const result = await service.login(req.body);
			setAuthCookies(res, result);
			res.status(200).json(result.user);
		},
		async refresh(req, res) {
			const token = readRefreshToken(req);
			if (!token) {
				throw new UnauthorizedError();
			}
			const tokens = await service.refresh(token);
			setAuthCookies(res, tokens);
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
