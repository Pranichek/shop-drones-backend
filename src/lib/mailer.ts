import type { Mailer } from "../services/auth/auth.types.js";

export interface MailerOptions {
	resendApiKey?: string;
	from?: string;
}

export function createMailer(options: MailerOptions): Mailer {
	return {
		async sendVerificationEmail(to, link) {
			if (!options.resendApiKey || !options.from) {
				console.info(`[Mailer] Verification email to ${to}: ${link}`);
				return;
			}

			const response = await fetch("https://api.resend.com/emails", {
				method: "POST",
				headers: {
					Authorization: `Bearer ${options.resendApiKey}`,
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					from: options.from,
					to,
					subject: "Verify your email",
					html: `<p>Click <a href="${link}">here</a> to verify your email.</p>`,
				}),
			});

			if (!response.ok) {
				const details = await response.text();
				throw new Error(
					`Failed to send verification email (${response.status}): ${details}`,
				);
			}
		},
	};
}
