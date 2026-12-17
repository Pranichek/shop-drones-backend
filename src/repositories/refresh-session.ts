import type { RefreshSessionRepository } from "../domain/refresh-session/repository.js";
import { db } from "../prisma/db.js";

export function createRefreshSessionRepository(): RefreshSessionRepository {
	const sessions = db.orm.public.RefreshSession;

	return {
		async create(session) {
			await sessions.create(session);
		},
		getByHash(tokenHash) {
			return sessions.where({ tokenHash }).first();
		},
		async replaceHash(oldHash, newHash) {
			if (oldHash === newHash) {
				return false;
			}

			const session = await sessions
				.where({ tokenHash: oldHash })
				.update({ tokenHash: newHash });
			return session !== null;
		},
		async deleteByHash(tokenHash) {
			await sessions.where({ tokenHash }).delete();
		},
	};
}
