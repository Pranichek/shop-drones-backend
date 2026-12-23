import type { RequestHandler } from "express";
import type { ZodType } from "zod";
import { ValidationError } from "../../shared/errors.js";

export function validate(schema: ZodType): RequestHandler {
	return (req, _res, next) => {
		const result = schema.safeParse(req.body);
		if (!result.success) {
			const errors = result.error.issues.map((issues) => ({
				path: issues.path.map(String).join("."),
				message: issues.message,
			}));
			throw new ValidationError("Invalid request body", errors);
		} else {
			req.body = result.data;
			next();
		}
	};
}
