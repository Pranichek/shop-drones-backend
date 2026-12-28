import type { RefreshSessionRepository } from "../domain/refresh-session/repository.js";
import type { Database } from "../prisma/db.js";

export function createRefreshSessionRepository(
	database: Database,
): RefreshSessionRepository {
	const sessions = database.orm.public.RefreshSession;

	return {
		async addSession(session) {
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
		async removeSession(tokenHash) {
			await sessions.where({ tokenHash }).delete();
		},
	};
}
