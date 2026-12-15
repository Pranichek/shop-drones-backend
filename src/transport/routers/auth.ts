import { type RequestHandler, Router } from "express";
import { validateRequest } from "../../middleware/validate-request.js";
import { loginSchema, registerSchema } from "../dto/auth/requests.js";
import type { AuthHandlers } from "../handlers/auth.js";

export function createAuthRouter(
	handlers: AuthHandlers,
	requireAuth: RequestHandler,
): Router {
	const router = Router();
	router.post(
		"/register",
		validateRequest({ body: registerSchema }),
		handlers.register,
	);
	router.post("/login", validateRequest({ body: loginSchema }), handlers.login);
	router.post("/refresh", handlers.refresh);
	router.get("/me", requireAuth, handlers.me);
	router.post("/logout", handlers.logout);
	return router;
}
