export interface User {
	id: number;
	email: string;
	passwordHash: string;
	firstName: string;
	lastName: string | null;
	middleName: string | null;
	phone: string | null;
	birthDate: Date | null;
	createdAt: Date;
}

export interface NewUser {
	email: string;
	passwordHash: string;
	firstName: string;
	lastName?: string | null;
	middleName?: string | null;
	phone?: string | null;
	birthDate?: Date | null;
}
