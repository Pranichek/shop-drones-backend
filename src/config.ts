import "dotenv/config";

function required(name: string): string {
	const value = process.env[name];
	if (!value) {
		throw new Error(`${name} is not defined`);
	}
	return value;
}

function positiveInt(name: string, fallback: number): number {
	const raw = process.env[name];
	if (raw === undefined || raw === "") {
		return fallback;
	}
	const value = Number(raw);
	if (!Number.isSafeInteger(value) || value <= 0) {
		throw new Error(`${name} must be a positive number`);
	}
	return value;
}

const accessSecret = required("JWT_ACCESS_SECRET");
const corsOrigin = process.env.CORS_ORIGIN ?? "http://localhost:5173";

export const config = {
	port: positiveInt("PORT", 3000),
	corsOrigin,
	clientUrl: process.env.CLIENT_URL ?? corsOrigin,
	databaseUrl: required("DATABASE_URL"),
	isProduction: process.env.NODE_ENV === "production",
	passwordPepper: required("PASSWORD_PEPPER"),
	jwt: {
		accessSecret,
		refreshSecret: required("JWT_REFRESH_SECRET"),
		emailSecret: process.env.JWT_EMAIL_SECRET || accessSecret,
		accessTtlMs: positiveInt("TOKEN_ACCESS_TIME", 15 * 60 * 1000),
		refreshTtlMs: positiveInt(
			"TOKEN_REFRESH_TIME",
			7 * 24 * 60 * 60 * 1000,
		),
		emailTtlMs: positiveInt("TOKEN_EMAIL_TIME", 24 * 60 * 60 * 1000),
	},
	mail: {
		resendApiKey: process.env.RESEND_API_KEY,
		from: process.env.MAIL_FROM,
	},
};
