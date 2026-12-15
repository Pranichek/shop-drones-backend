import { z } from "zod";

export interface MessageResponse {
	message: string;
}

export const idParamsSchema = z.object({
	id: z.coerce.number().int().positive(),
});
export type IdParams = z.infer<typeof idParamsSchema>;

export type NoParams = Record<string, never>;
