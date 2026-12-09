import express from "express";
import cors from "cors";
import type { Config } from "./config.js";

export function createApp(config: typeof Config) {
    const app = express();
	app.use(cors({ origin: config.crossOrigin, credentials: true }));
	app.use(express.json());;
	return app;
}
