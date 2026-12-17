import type { RequestHandler } from "express";
import type { AuthService } from "../../services/auth/auth.types.js";
import { UnauthorizedError } from "../../shared/errors.js";
import {
	clearAuthCookies,
	readRefreshToken,
	setAuthCookies,
} from "../cookies/auth-cookies.js";
import type {
	LoginRequest,
	RegisterRequest,
	ResendVerificationRequest,
	VerifyEmailRequest,
} from "../dto/auth/requests.js";
import type { AuthUserResponse } from "../dto/auth/responses.js";
import type { MessageResponse, NoParams } from "../dto/common.js";

export interface AuthHandlers {
	register: RequestHandler<NoParams, MessageResponse, RegisterRequest>;
	verifyEmail: RequestHandler<NoParams, AuthUserResponse, VerifyEmailRequest>;
	resendVerification: RequestHandler<
		NoParams,
		MessageResponse,
		ResendVerificationRequest
	>;
	login: RequestHandler<NoParams, AuthUserResponse, LoginRequest>;
	refresh: RequestHandler<NoParams, MessageResponse>;
	me: RequestHandler<NoParams, AuthUserResponse>;
	logout: RequestHandler<NoParams, MessageResponse>;
}

export function createAuthHandlers(service: AuthService): AuthHandlers {
	return {
		async register(req, res) {
			await service.register(req.body);
			res.status(202).json({
				message: "Please check your email to verify your account",
			});
		},
		async verifyEmail(req, res) {
			const result = await service.verifyEmail(req.body.token);
			setAuthCookies(res, result);
			res.status(200).json(result.user);
		},
		async resendVerification(req, res) {
			await service.resendVerification(req.body.email);
			res.status(200).json({ message: "Verification email sent" });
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
