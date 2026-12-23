import type { PendingRegistrationRepository } from "../domain/pending-registration/repository.js";
import { db } from "../prisma/db.js";

export function createPendingRegistrationRepository(): PendingRegistrationRepository {
	const registrations = db.orm.public.PendingRegistration;

	return {
		upsert({ email, passwordHash, expiresAt }) {
			return registrations.upsert({
				conflictOn: { email },
				create: { email, passwordHash, expiresAt },
				update: { passwordHash, expiresAt },
			});
		},
		getById(id) {
			return registrations.where({ id }).first();
		},
		getByEmail(email) {
			return registrations.where({ email }).first();
		},
		async deleteById(id) {
			await registrations.where({ id }).delete();
		},
	};
}
