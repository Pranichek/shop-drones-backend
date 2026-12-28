import type {
	NewPendingRegistration,
	PendingRegistration,
	RegistrationToken,
} from "./entity.js";

export interface PendingRegistrationRepository {
	saveRegistration(
		registration: NewPendingRegistration,
	): Promise<PendingRegistration>;
	renewToken(id: number, token: RegistrationToken): Promise<void>;
	getByEmail(email: string): Promise<PendingRegistration | null>;
	getByTokenHash(tokenHash: string): Promise<PendingRegistration | null>;
	removeRegistration(id: number): Promise<void>;
}
