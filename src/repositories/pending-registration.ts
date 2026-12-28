import type { PendingRegistrationRepository } from "../domain/pending-registration/repository.js";
import type { Database } from "../prisma/db.js";

export function createPendingRegistrationRepository(
	database: Database,
): PendingRegistrationRepository {
	const registrations = database.orm.public.PendingRegistration;

	return {
		saveRegistration({ email, passwordHash, tokenHash, expiresAt }) {
			return registrations.upsert({
				conflictOn: { email },
				create: { email, passwordHash, tokenHash, expiresAt },
				update: { passwordHash, tokenHash, expiresAt },
			});
		},
		async renewToken(id, { tokenHash, expiresAt }) {
			await registrations.where({ id }).update({ tokenHash, expiresAt });
		},
		getByEmail(email) {
			return registrations.where({ email }).first();
		},
		getByTokenHash(tokenHash) {
			return registrations.where({ tokenHash }).first();
		},
		async removeRegistration(id) {
			await registrations.where({ id }).delete();
		},
	};
}
