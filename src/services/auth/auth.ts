import { ConflictError, UnauthorizedError } from "../../shared/errors.js";
import type { AuthService, AuthServiceDeps } from "./auth.types.js";

export function createAuthService(deps: AuthServiceDeps): AuthService {
	const {
		users,
		pendings,
		sessions,
		passwords,
		tokens,
		mailer,
		refreshTtlMs,
		emailTtlMs,
		clientUrl,
	} = deps;

	return {
		async register(input) {
			const existingUser = await users.getByEmail(input.email);

			if (existingUser) {
				throw new ConflictError("Email");
			}

			const passwordHash = await passwords.hash(input.password);

			const pending = await pendings.upsert({
				email: input.email,
				passwordHash: passwordHash,
				expiresAt: new Date(Date.now() + emailTtlMs),
			});

			const emailToken = tokens.signEmail(pending.id);
			const link = `${clientUrl}/verify-email?token=${emailToken}`;

			await mailer.sendVerificationEmail(pending.email, link);
		},

		async verifyEmail(token) {
			const pendingId = tokens.verifyEmail(token);
			const pending = await pendings.getById(pendingId);

			if (!pending) {
				throw new UnauthorizedError("Invalid or expired link");
			}
			if (pending.expiresAt.getTime() <= Date.now()) {
				throw new UnauthorizedError("Invalid or expired link");
			}

			const user = await users.create({
				email: pending.email,
				passwordHash: pending.passwordHash,
			});

			await pendings.deleteById(pending.id);

			const accessToken = tokens.signAccess(user.id);
			const refreshToken = tokens.signRefresh(user.id);

			await sessions.create({
				userId: user.id,
				tokenHash: tokens.hash(refreshToken),
				expiresAt: new Date(Date.now() + refreshTtlMs),
			});

			return {
				user: {
					id: user.id,
					email: user.email,
				},
				accessToken: accessToken,
				refreshToken: refreshToken,
			};
		},

		async resendVerification(email) {
			const pending = await pendings.getByEmail(email);

			if (!pending) {
				return;
			}

			const updated = await pendings.upsert({
				email: pending.email,
				passwordHash: pending.passwordHash,
				expiresAt: new Date(Date.now() + emailTtlMs),
			});

			const emailToken = tokens.signEmail(updated.id);
			const link = `${clientUrl}/verify-email?token=${emailToken}`;

			await mailer.sendVerificationEmail(updated.email, link);
		},

		async login(input) {
			const user = await users.getByEmail(input.email);

			if (
				!user ||
				!(await passwords.verify(user.passwordHash, input.password))
			) {
				throw new UnauthorizedError("Invalid email or password");
			}

			const accessToken = tokens.signAccess(user.id);
			const refreshToken = tokens.signRefresh(user.id);

			await sessions.create({
				userId: user.id,
				tokenHash: tokens.hash(refreshToken),
				expiresAt: new Date(Date.now() + refreshTtlMs),
			});

			return {
				user: {
					id: user.id,
					email: user.email,
				},
				accessToken: accessToken,
				refreshToken: refreshToken,
			};
		},

		async refresh(refreshToken) {
			const userId = tokens.verifyRefresh(refreshToken);
			const oldTokenHash = tokens.hash(refreshToken);
			const session = await sessions.getByHash(oldTokenHash);

			if (!session || session.userId !== userId) {
				throw new UnauthorizedError();
			}
			if (session.expiresAt.getTime() <= Date.now()) {
				throw new UnauthorizedError();
			}

			const newAccessToken = tokens.signAccess(userId);
			const newRefreshToken = tokens.signRefresh(userId);
			const newTokenHash = tokens.hash(newRefreshToken);

			const isUpdated = await sessions.replaceHash(
				oldTokenHash,
				newTokenHash,
			);

			if (!isUpdated) {
				throw new UnauthorizedError();
			}

			return {
				accessToken: newAccessToken,
				refreshToken: newRefreshToken,
			};
		},
		async logout(refreshToken) {
			if (!refreshToken) {
				return;
			}

			await sessions.deleteByHash(tokens.hash(refreshToken));
		},

		async me(id) {
			const user = await users.getById(id);

			if (!user) {
				throw new UnauthorizedError();
			}

			return { id: user.id, email: user.email };
		},
	};
}
