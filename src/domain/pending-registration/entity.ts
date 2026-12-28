export interface PendingRegistration {
	id: number;
	email: string;
	tokenHash: string;
	passwordHash: string;
	expiresAt: Date;
	createdAt: Date;
}

export interface NewPendingRegistration {
	email: string;
	tokenHash: string;
	passwordHash: string;
	expiresAt: Date;
}

export interface RegistrationToken {
	tokenHash: string;
	expiresAt: Date;
}
