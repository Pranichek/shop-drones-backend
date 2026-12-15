import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { config } from "./config.js";
import { ROUTES } from "./shared/constants.js";
import { errorHandler } from "./transport/middlewares/error-handler.js";
import { notFoundHandler } from "./transport/middlewares/not-found-handler.js";
import { apiRouter } from "./transport/routers/index.js";

const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use(ROUTES.API, apiRouter);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(config.port, () => {
	console.log(`server is listening on ${config.port}`);
});
