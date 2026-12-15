import type { UserRepository } from "../domain/user/repository.js";
import { db } from "../prisma/db.js";
import { AlreadyExistsError } from "../shared/errors.js";

export function createUserRepository(): UserRepository {
	const users = db.orm.public.User;

	return {
		async create(user) {
			try {
				return await users.create(user);
			} catch (error) {
				if (
					error instanceof Error &&
					"constraint" in error &&
					error.constraint === "User_email_key"
				) {
					throw new AlreadyExistsError("Email already exists");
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
