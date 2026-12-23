export interface PendingRegistration {
	id: number;
	email: string;
	passwordHash: string;
	expiresAt: Date;
	createdAt: Date;
}

export interface NewPendingRegistration {
	email: string;
	passwordHash: string;
	expiresAt: Date;
}
