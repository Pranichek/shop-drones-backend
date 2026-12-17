export const ROUTES = {
	API: "/api",
	AUTH: "/auth",
} as const;

export const AUTH_ROUTES = {
	REGISTER: "/register",
	VERIFY_EMAIL: "/verify-email",
	RESEND_VERIFICATION: "/resend-verification",
	LOGIN: "/login",
	REFRESH: "/refresh",
	LOGOUT: "/logout",
	ME: "/me",
} as const;

export const AUTH_COOKIES = {
	ACCESS: "accessToken",
	REFRESH: "refreshToken",
} as const;

export const COOKIE_PATHS = {
	ACCESS: "/",
	REFRESH: `${ROUTES.API}${ROUTES.AUTH}`,
} as const;
