import { UnauthorizedError } from "../../shared/errors.js";
import type { AuthService, AuthServiceDeps } from "./auth.types.js";

export function createAuthService(deps: AuthServiceDeps): AuthService {
	const { users, sessions, passwords, tokens, refreshTtlMs } = deps;

	return {
		async register(input) {
			const passwordHash = await passwords.hash(input.password);

			const user = await users.create({
				email: input.email,
				passwordHash: passwordHash,
			});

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
