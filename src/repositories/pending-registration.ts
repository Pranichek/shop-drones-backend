import type { PendingRegistrationRepository } from "../domain/pending-registration/repository.js";
import { db } from "../prisma/db.js";

export function createPendingRegistrationRepository(): PendingRegistrationRepository {
	const pendingRegistrations = db.orm.public.PendingRegistration;

	return {
		upsert(data) {
			return pendingRegistrations.upsert({
				create: data,
				update: {
					passwordHash: data.passwordHash,
					expiresAt: data.expiresAt,
				},
			});
		},
		getById(id) {
			return pendingRegistrations.where({ id }).first();
		},
		getByEmail(email) {
			return pendingRegistrations.where({ email }).first();
		},
		async deleteById(id) {
			await pendingRegistrations.where({ id }).delete();
		},
	};
}
