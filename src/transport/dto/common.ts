import type { ValidationIssue } from "../../shared/errors.js";

export interface MessageResponse {
	message: string;
}

export interface ErrorResponse {
	message: string;
}

export interface ValidationErrorResponse extends ErrorResponse {
	errors: ValidationIssue[];
}
