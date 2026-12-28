import type { UserRepository } from "../domain/user/repository.js";
import type { Database } from "../prisma/db.js";
import { ConflictError } from "../shared/errors.js";

export function createUserRepository(database: Database): UserRepository {
	const users = database.orm.public.User;

	return {
		async addUser(user) {
			try {
				return await users.create(user);
			} catch (error) {
				if (
					error instanceof Error &&
					"constraint" in error &&
					error.constraint === "User_email_key"
				) {
					throw new ConflictError("Email");
				}
				throw error;
			}
		},
		getByEmail(email) {
			return users.where({ email }).first();
		},
		getById(id) {
			return users.where({ id }).first();
		},
	};
}
