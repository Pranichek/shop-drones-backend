import { type RequestHandler, Router } from "express";
import { AUTH_ROUTES } from "../../shared/constants.js";
import {
	loginSchema,
	registerSchema,
	resendVerificationSchema,
	verifyEmailSchema,
} from "../dto/auth/requests.js";
import type { AuthHandlers } from "../handlers/auth.js";
import { validate } from "../middlewares/validate.js";

export function createAuthRouter(
	handlers: AuthHandlers,
	requireAuth: RequestHandler,
): Router {
	const router = Router();
	router.post(
		AUTH_ROUTES.REGISTER,
		validate(registerSchema),
		handlers.register,
	);
	router.post(
		AUTH_ROUTES.VERIFY_EMAIL,
		validate(verifyEmailSchema),
		handlers.verifyEmail,
	);
	router.post(
		AUTH_ROUTES.RESEND_VERIFICATION,
		validate(resendVerificationSchema),
		handlers.resendVerification,
	);
	router.post(AUTH_ROUTES.LOGIN, validate(loginSchema), handlers.login);
	router.post(AUTH_ROUTES.REFRESH, handlers.refresh);
	router.get(AUTH_ROUTES.ME, requireAuth, handlers.me);
	router.post(AUTH_ROUTES.LOGOUT, handlers.logout);
	return router;
}
