import type { ErrorRequestHandler, Response } from "express";
import { ZodError } from "zod";
import {
	AppError,
	InvalidDataError,
	ValidationError,
} from "../../shared/errors.js";

interface ErrorResponseBody {
	error: {
		code: string;
		message: string;
		details?: unknown;
	};
}

function formatZodIssues(error: ZodError): Array<{
	path: string;
	message: string;
}> {
	return error.issues.map((issue) => ({
		path:
			issue.path.length > 0 ? issue.path.map(String).join(".") : "(root)",
		message: issue.message,
	}));
}

function isMalformedJsonError(error: unknown): boolean {
	return (
		error instanceof SyntaxError &&
		"type" in error &&
		error.type === "entity.parse.failed"
	);
}

function toAppError(error: unknown): AppError {
	if (error instanceof AppError) {
		return error;
	}

	if (error instanceof ZodError) {
		return new ValidationError(
			"Request validation failed",
			formatZodIssues(error),
		);
	}

	if (isMalformedJsonError(error)) {
		return new InvalidDataError("Malformed JSON in request body");
	}

	return new AppError("Internal server error");
}

function sendError(res: Response, error: AppError): void {
	const body: ErrorResponseBody = {
		error: {
			code: error.code,
			message: error.message,
		},
	};

	if (error.details !== undefined) {
		body.error.details = error.details;
	}

	res.status(error.statusCode).json(body);
}

export const errorHandler: ErrorRequestHandler = (error, _req, res, next) => {
	if (res.headersSent) {
		next(error);
		return;
	}

	const appError = toAppError(error);

	if (appError.statusCode >= 500) {
		console.error(error);
	}

	sendError(res, appError);
};
