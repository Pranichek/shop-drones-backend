import type { PendingRegistrationRepository } from "../../domain/pending-registration/repository.js";
import type { RefreshSessionRepository } from "../../domain/refresh-session/repository.js";
import type { PublicUser } from "../../domain/user/entity.js";
import type { UserRepository } from "../../domain/user/repository.js";

export interface Mailer {
	sendVerificationEmail(to: string, link: string): Promise<void>;
}

export interface AuthInput {
	email: string;
	password: string;
}

export interface AuthTokens {
	accessToken: string;
	refreshToken: string;
}

export interface AuthResult extends AuthTokens {
	user: PublicUser;
}

export interface PasswordHasher {
	hash(password: string): Promise<string>;
	verify(hash: string, password: string): Promise<boolean>;
}

export interface TokenService {
	signAccess(userId: number): string;
	signRefresh(userId: number): string;
	createEmailToken(): string;
	verifyAccess(token: string): number;
	verifyRefresh(token: string): number;
	hash(token: string): string;
}

export interface AuthRepositories {
	users: UserRepository;
	pendings: PendingRegistrationRepository;
	sessions: RefreshSessionRepository;
}

export interface AuthServiceDeps extends AuthRepositories {
	transaction<T>(
		work: (repositories: AuthRepositories) => Promise<T>,
	): Promise<T>;
	passwords: PasswordHasher;
	tokens: TokenService;
	mailer: Mailer;
	refreshTtlMs: number;
	emailTtlMs: number;
	clientUrl: string;
}

export interface AuthService {
	register(input: AuthInput): Promise<void>;
	verifyEmail(token: string): Promise<AuthResult>;
	resendVerification(email: string): Promise<void>;
	login(input: AuthInput): Promise<AuthResult>;
	refresh(refreshToken: string): Promise<AuthTokens>;
	logout(refreshToken?: string): Promise<void>;
	me(userId: number): Promise<PublicUser>;
}
