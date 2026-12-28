import type { NewUser, User } from "./entity.js";

export interface UserRepository {
	addUser(user: NewUser): Promise<User>;
	getByEmail(email: string): Promise<User | null>;
	getById(id: number): Promise<User | null>;
}
