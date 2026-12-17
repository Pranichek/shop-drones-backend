export interface PendingRegistration {
	id: number;
	email: string;
	passwordHash: string;
	expiresAt: Date;
	createdAt: Date;
}

export type NewPendingRegistration = Omit<
	PendingRegistration,
	"id" | "createdAt"
>;
