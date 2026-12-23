import type { NewPendingRegistration, PendingRegistration } from "./entity.js";

export interface PendingRegistrationRepository {
	upsert(registration: NewPendingRegistration): Promise<PendingRegistration>;
	getById(id: number): Promise<PendingRegistration | null>;
	getByEmail(email: string): Promise<PendingRegistration | null>;
	deleteById(id: number): Promise<void>;
}
