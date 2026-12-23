import { Router } from "express";
import { createAuthModule } from "../../modules/auth.js";
import { ROUTES } from "../../shared/constants.js";
import { healthRouter } from "./health.js";

export const apiRouter = Router();

apiRouter.use(healthRouter);
apiRouter.use(ROUTES.AUTH, createAuthModule());
