export type ErrorDetails = unknown;

export class AppError extends Error {
	readonly statusCode: number;
	readonly code: string;
	readonly details?: ErrorDetails;

	constructor(
		message: string,
		statusCode = 500,
		code = "INTERNAL_SERVER_ERROR",
		details?: ErrorDetails,
	) {
		super(message);
		this.name = new.target.name;
		this.statusCode = statusCode;
		this.code = code;
		this.details = details;
	}
}

export class NotFoundError extends AppError {
	constructor(message = "Resource not found", details?: ErrorDetails) {
		super(message, 404, "NOT_FOUND", details);
	}
}

export class AlreadyExistsError extends AppError {
	constructor(message = "Resource already exists", details?: ErrorDetails) {
		super(message, 409, "ALREADY_EXISTS", details);
	}
}

export class InvalidDataError extends AppError {
	constructor(message = "Invalid data", details?: ErrorDetails) {
		super(message, 400, "INVALID_DATA", details);
	}
}

export class UnauthorizedError extends AppError {
	constructor(message = "Unauthorized", details?: ErrorDetails) {
		super(message, 401, "UNAUTHORIZED", details);
	}
}

export class ValidationError extends AppError {
	constructor(message = "Validation failed", details?: ErrorDetails) {
		super(message, 422, "VALIDATION_ERROR", details);
	}
}
