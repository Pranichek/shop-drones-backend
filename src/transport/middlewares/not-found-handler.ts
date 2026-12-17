import type { RequestHandler } from "express";
import { NotFoundError } from "../../shared/errors.js";

export const notFoundHandler: RequestHandler = () => {
	throw new NotFoundError("Route");
};
