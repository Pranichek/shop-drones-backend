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

export const config = {
	port: positiveInt("PORT", 3000),
	databaseUrl: required("DATABASE_URL"),
	isProduction: process.env.NODE_ENV === "production",
	passwordPepper: required("PASSWORD_PEPPER"),
	clientUrl: required("CLIENT_URL"),
	jwt: {
		accessSecret: required("JWT_ACCESS_SECRET"),
		refreshSecret: required("JWT_REFRESH_SECRET"),
		emailSecret: required("JWT_EMAIL_SECRET"),
		accessTtlMs: positiveInt("TOKEN_ACCESS_TIME", 15 * 60 * 1000),
		refreshTtlMs: positiveInt(
			"TOKEN_REFRESH_TIME",
			7 * 24 * 60 * 60 * 1000,
		),
		emailTtlMs: positiveInt("TOKEN_EMAIL_TIME", 30 * 60 * 1000),
	},
	mail: {
		host: required("SMTP_HOST"),
		port: positiveInt("SMTP_PORT", 587),
		user: required("SMTP_USER"),
		pass: required("SMTP_PASS"),
		from: required("MAIL_FROM"),
	},
};
