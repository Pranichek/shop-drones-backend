import nodemailer from "nodemailer";
import type { Mailer } from "../services/auth/auth.types.js";

export interface MailerOptions {
	host: string;
	port: number;
	user: string;
	pass: string;
	from: string;
}

export function createMailer(options: MailerOptions): Mailer {
	const transporter = nodemailer.createTransport({
		host: options.host,
		port: options.port,
		auth: {
			user: options.user,
			pass: options.pass,
		},
	});

	return {
		async sendVerificationEmail(to, link) {
			await transporter.sendMail({
				from: options.from,
				to: to,
				subject: "Підтвердження пошти",
				html: `<p>Щоб завершити реєстрацію, перейдіть за <a href="${link}">посиланням</a>. Посилання діє 30 хвилин.</p>`,
			});
		},
	};
}
