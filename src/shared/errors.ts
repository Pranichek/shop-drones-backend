export interface ValidationIssue {
    path: string;
    message: string;
} 

export class AppError extends Error {
    readonly status: number;
    
    constructor(message: string, status: number) {
        super(message)
        this.status = status;
        
    }
}

export class NotFoundError extends AppError {
    constructor(resource: string) {
        super(`${resource} not found`, 404);
    }
}
export class ConflictError extends AppError {
    constructor(resource: string) {
        super(`${resource} already exists`, 409);
    }
}
export class UnauthorizedError extends AppError {
    constructor(resource: string) {
        super(`${resource} is unauthorized`, 401);
    }
}

export class ValidationError extends AppError {
    readonly errors: ValidationIssue[];
    
    constructor(message: string, errors: ValidationIssue[]) {
        super(message, 422);
        this.errors = errors;
    }
}