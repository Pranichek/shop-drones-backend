import type { RefreshSessionRepository } from "../../domain/refresh-session/repository.js";
import type { PublicUser } from "../../domain/user/entity.js";
import type { UserRepository } from "../../domain/user/repository.js";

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
	signEmail(pendingId: number): string;
	verifyAccess(token: string): number;
	verifyRefresh(token: string): number;
	verifyEmail(token: string): number;
	hash(token: string): string;
}

export interface AuthServiceDeps {
	users: UserRepository;
	sessions: RefreshSessionRepository;
	passwords: PasswordHasher;
	tokens: TokenService;
	refreshTtlMs: number;
}

export interface AuthService {
	register(input: AuthInput): Promise<AuthResult>;
	login(input: AuthInput): Promise<AuthResult>;
	refresh(refreshToken: string): Promise<AuthTokens>;
	logout(refreshToken?: string): Promise<void>;
	me(userId: number): Promise<PublicUser>;
}
