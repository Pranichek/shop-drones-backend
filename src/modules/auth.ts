import { config } from "../config.js";
import { createPasswordHasher } from "../lib/password.js";
import { createTokenService } from "../lib/tokens.js";
import { createRefreshSessionRepository } from "../repositories/refresh-session.js";
import { createUserRepository } from "../repositories/user.js";
import { createAuthService } from "../services/auth/auth.js";
import { createAuthHandlers } from "../transport/handlers/auth.js";
import { createRequireAuth } from "../transport/middlewares/require-auth.js";
import { createAuthRouter } from "../transport/routers/auth.js";

export function createAuthModule() {
	const tokens = createTokenService(config.jwt);

	const authService = createAuthService({
		users: createUserRepository(),
		sessions: createRefreshSessionRepository(),
		passwords: createPasswordHasher(config.passwordPepper),
		tokens: tokens,
		refreshTtlMs: config.jwt.refreshTtlMs,
	});

	const handlers = createAuthHandlers(authService);
	const requireAuth = createRequireAuth(tokens);

	return createAuthRouter(handlers, requireAuth);
}
