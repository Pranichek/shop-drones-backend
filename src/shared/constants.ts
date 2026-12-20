export const ROUTES = {
	API: "/api",
	AUTH: "/auth",
};

export const AUTH_ROUTES = {
	REGISTER: "/register",
	LOGIN: "/login",
	REFRESH: "/refresh",
	LOGOUT: "/logout",
	ME: "/me",
	VERIFY_EMAIL: "/verify-email",
	RESEND_VERIFICATION: "/resend-verification",
};

export const AUTH_COOKIES = {
	ACCESS: "accessToken",
	REFRESH: "refreshToken",
};

export const COOKIE_PATHS = {
	ACCESS: "/",
	REFRESH: `${ROUTES.API}${ROUTES.AUTH}`,
};
