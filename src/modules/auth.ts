import { config } from "../config.js";
import { createMailer } from "../lib/mailer.js";
import { createPasswordHasher } from "../lib/password.js";
import { createTokenService } from "../lib/tokens.js";
import { db } from "../prisma/db.js";
import { createPendingRegistrationRepository } from "../repositories/pending-registration.js";
import { createRefreshSessionRepository } from "../repositories/refresh-session.js";
import { createUserRepository } from "../repositories/user.js";
import { createAuthService } from "../services/auth/auth.js";
import { createAuthHandlers } from "../transport/handlers/auth.js";
import { createRequireAuth } from "../transport/middlewares/require-auth.js";
import { createAuthRouter } from "../transport/routers/auth.js";

export function createAuthModule() {
	const tokens = createTokenService(config.jwt);

	const authService = createAuthService({
		users: createUserRepository(db),
		pendings: createPendingRegistrationRepository(db),
		sessions: createRefreshSessionRepository(db),
		transaction: (work) =>
			db.transaction((tx) =>
				work({
					users: createUserRepository(tx),
					pendings: createPendingRegistrationRepository(tx),
					sessions: createRefreshSessionRepository(tx),
				}),
			),
		passwords: createPasswordHasher(config.passwordPepper),
		tokens: tokens,
		mailer: createMailer(config.mail),
		refreshTtlMs: config.jwt.refreshTtlMs,
		emailTtlMs: config.jwt.emailTtlMs,
		clientUrl: config.clientUrl,
	});

	const handlers = createAuthHandlers(authService);
	const requireAuth = createRequireAuth(tokens);

	return createAuthRouter(handlers, requireAuth);
}
