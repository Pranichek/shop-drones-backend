import type { PendingRegistration } from "../../domain/pending-registration/entity.js";
import type { User } from "../../domain/user/entity.js";
import { ConflictError, UnauthorizedError } from "../../shared/errors.js";
import type { AuthResult, AuthService, AuthServiceDeps } from "./auth.types.js";

export function createAuthService(deps: AuthServiceDeps): AuthService {
	const {
		users,
		pendingRegistrations,
		sessions,
		passwords,
		tokens,
		mailer,
		refreshTtlMs,
		emailTtlMs,
		verificationUrl,
	} = deps;

	async function createSessionTokens(user: User): Promise<AuthResult> {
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
			accessToken,
			refreshToken,
		};
	}

	async function sendVerification(
		pending: PendingRegistration,
	): Promise<void> {
		const emailToken = tokens.signEmail(pending.id);
		const link = `${verificationUrl}?token=${encodeURIComponent(emailToken)}`;
		await mailer.sendVerificationEmail(pending.email, link);
	}

	return {
		async register(input) {
			const email = input.email.trim().toLowerCase();
			if (await users.getByEmail(email)) {
				throw new ConflictError("Email");
			}

			const passwordHash = await passwords.hash(input.password);
			const pending = await pendingRegistrations.upsert({
				email,
				passwordHash,
				expiresAt: new Date(Date.now() + emailTtlMs),
			});

			await sendVerification(pending);
		},

		async verifyEmail(token) {
			const pendingId = tokens.verifyEmail(token);
			const pending = await pendingRegistrations.getById(pendingId);

			if (!pending) {
				throw new UnauthorizedError(
					"Invalid or expired verification token",
				);
			}

			if (pending.expiresAt.getTime() <= Date.now()) {
				await pendingRegistrations.deleteById(pending.id);
				throw new UnauthorizedError(
					"Invalid or expired verification token",
				);
			}

			if (await users.getByEmail(pending.email)) {
				await pendingRegistrations.deleteById(pending.id);
				throw new ConflictError("Email");
			}

			const user = await users.create({
				email: pending.email,
				passwordHash: pending.passwordHash,
			});

			await pendingRegistrations.deleteById(pending.id);
			return createSessionTokens(user);
		},

		async resendVerification(emailInput) {
			const email = emailInput.trim().toLowerCase();
			if (await users.getByEmail(email)) {
				return;
			}

			const pending = await pendingRegistrations.getByEmail(email);
			if (!pending) {
				return;
			}

			const updated = await pendingRegistrations.upsert({
				email: pending.email,
				passwordHash: pending.passwordHash,
				expiresAt: new Date(Date.now() + emailTtlMs),
			});

			await sendVerification(updated);
		},

		async login(input) {
			const email = input.email.trim().toLowerCase();
			const user = await users.getByEmail(email);

			if (
				!user ||
				!(await passwords.verify(user.passwordHash, input.password))
			) {
				throw new UnauthorizedError("Invalid email or password");
			}

			return createSessionTokens(user);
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
