import type { RequestHandler } from "express";
import type { ZodType } from "zod";

export type RequestPart = "body" | "query" | "params";

export type RequestSchemas = Partial<Record<RequestPart, ZodType>>;

export interface ValidatedRequestData {
	body?: unknown;
	query?: unknown;
	params?: unknown;
}

declare global {
	namespace Express {
		interface Request {
			validated?: ValidatedRequestData;
		}
	}
}

export function validateRequest(schemas: RequestSchemas): RequestHandler {
	return (req, _res, next) => {
		try {
			const validated: ValidatedRequestData = {};

			if (schemas.params) {
				validated.params = schemas.params.parse(req.params);
				req.params = validated.params as typeof req.params;
			}

			if (schemas.query) {
				validated.query = schemas.query.parse(req.query);
			}

			if (schemas.body) {
				validated.body = schemas.body.parse(req.body);
				req.body = validated.body;
			}

			req.validated = validated;
			next();
		} catch (error) {
			next(error);
		}
	};
}
