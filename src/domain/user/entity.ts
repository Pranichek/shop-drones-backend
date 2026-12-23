export interface User {
	id: number;
	email: string;
	passwordHash: string;
	firstName: string | null;
	lastName: string | null;
	middleName: string | null;
	phone: string | null;
	birthDate: Date | null;
	createdAt: Date;
}

export type PublicUser = Pick<User, "id" | "email">;

export interface NewUser {
	email: string;
	passwordHash: string;
	firstName?: string | null;
	lastName?: string | null;
	middleName?: string | null;
	phone?: string | null;
	birthDate?: Date | null;
}
