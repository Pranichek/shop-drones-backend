import type { NewRefreshSession, RefreshSession } from "./entity.js";

export interface RefreshSessionRepository {
	addSession(session: NewRefreshSession): Promise<void>;
	getByHash(tokenHash: string): Promise<RefreshSession | null>;
	replaceHash(oldHash: string, newHash: string): Promise<boolean>;
	removeSession(tokenHash: string): Promise<void>;
}
