#!/usr/bin/env -S node
import type { Contract as End } from "../../snapshots/b861bd1c15255ea318cb3075b66994826794593ff1bba8985113debf75e166ce/contract";
import endContract from "../../snapshots/b861bd1c15255ea318cb3075b66994826794593ff1bba8985113debf75e166ce/contract.json" with {
	type: "json",
};
import {
	Migration,
	MigrationCLI,
	checkExpression,
	col,
	fn,
	lit,
	primaryKey,
	sql,
} from "@prisma/orm-postgres/migration";

export default class M extends Migration<never, End> {
	override readonly endContractJson = endContract;

	override get operations() {
		return [
			this.createSchema({ schema: "public" }),
			this.createTable({
				schema: "public",
				table: "Address",
				columns: [
					col("apartment", "text", {
						codecRef: { codecId: "pg/text@1" },
					}),
					col("city", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("entrance", "text", {
						codecRef: { codecId: "pg/text@1" },
					}),
					col("house", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("id", "SERIAL", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("isDefault", "bool", {
						notNull: true,
						default: lit(false),
						codecRef: { codecId: "pg/bool@1" },
					}),
					col("street", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("userId", "int4", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
				],
				constraints: [primaryKey(["id"])],
			}),
			this.createTable({
				schema: "public",
				table: "CartItem",
				columns: [
					col("id", "SERIAL", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("productId", "int4", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("quantity", "int4", {
						notNull: true,
						default: lit(1),
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("userId", "int4", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
				],
				constraints: [primaryKey(["id"])],
			}),
			this.createTable({
				schema: "public",
				table: "Category",
				columns: [
					col("icon", "text", { codecRef: { codecId: "pg/text@1" } }),
					col("id", "SERIAL", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("name", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
				],
				constraints: [primaryKey(["id"])],
			}),
			this.createTable({
				schema: "public",
				table: "ContactMessage",
				columns: [
					col("createdAt", "timestamptz(3)", {
						notNull: true,
						default: fn(sql`now()`),
						codecRef: {
							codecId: "pg/timestamptz-date@1",
							typeParams: { precision: 3 },
						},
					}),
					col("email", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("id", "SERIAL", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("messageText", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("name", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("phone", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
				],
				constraints: [primaryKey(["id"])],
			}),
			this.createTable({
				schema: "public",
				table: "Order",
				columns: [
					col("addressId", "int4", {
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("comment", "text", {
						codecRef: { codecId: "pg/text@1" },
					}),
					col("createdAt", "timestamptz(3)", {
						notNull: true,
						default: fn(sql`now()`),
						codecRef: {
							codecId: "pg/timestamptz-date@1",
							typeParams: { precision: 3 },
						},
					}),
					col("deliveryMethod", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("id", "SERIAL", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("novaPoshtaPoint", "text", {
						codecRef: { codecId: "pg/text@1" },
					}),
					col("paymentMethod", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("recipientEmail", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("recipientFirstName", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("recipientLastName", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("recipientMiddleName", "text", {
						codecRef: { codecId: "pg/text@1" },
					}),
					col("recipientPhone", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("status", "text", {
						notNull: true,
						default: lit("CREATED"),
						codecRef: { codecId: "pg/text@1" },
					}),
					col("totalAmount", "int4", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("trackingNumber", "text", {
						codecRef: { codecId: "pg/text@1" },
					}),
					col("userId", "int4", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
				],
				constraints: [
					primaryKey(["id"]),
					checkExpression(
						"Order_deliveryMethod_check_a0b96de8",
						sql`"deliveryMethod" IN ('NP_POSTOMAT', 'NP_BRANCH', 'NP_COURIER', 'KYIV_EXPRESS')`,
					),
					checkExpression(
						"Order_paymentMethod_check_f9709092",
						sql`"paymentMethod" IN ('ON_DELIVERY', 'CARD_ONLINE', 'PRIVAT_PAY', 'APPLE_PAY', 'GOOGLE_PAY', 'MONOPAY')`,
					),
					checkExpression(
						"Order_status_check_37a2976a",
						sql`"status" IN ('CREATED', 'PACKING', 'SHIPPED', 'DELIVERED', 'RECEIVED', 'CANCELLED')`,
					),
				],
			}),
			this.createTable({
				schema: "public",
				table: "OrderItem",
				columns: [
					col("id", "SERIAL", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("orderId", "int4", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("productId", "int4", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("productName", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("quantity", "int4", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("unitPrice", "int4", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
				],
				constraints: [primaryKey(["id"])],
			}),
			this.createTable({
				schema: "public",
				table: "PasswordReset",
				columns: [
					col("expiresAt", "timestamptz(3)", {
						notNull: true,
						codecRef: {
							codecId: "pg/timestamptz-date@1",
							typeParams: { precision: 3 },
						},
					}),
					col("id", "SERIAL", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("tokenHash", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("userId", "int4", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
				],
				constraints: [primaryKey(["id"])],
			}),
			this.createTable({
				schema: "public",
				table: "Product",
				columns: [
					col("categoryId", "int4", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("createdAt", "timestamptz(3)", {
						notNull: true,
						default: fn(sql`now()`),
						codecRef: {
							codecId: "pg/timestamptz-date@1",
							typeParams: { precision: 3 },
						},
					}),
					col("description", "text", {
						codecRef: { codecId: "pg/text@1" },
					}),
					col("id", "SERIAL", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("image", "text", {
						codecRef: { codecId: "pg/text@1" },
					}),
					col("name", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("price", "int4", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
				],
				constraints: [primaryKey(["id"])],
			}),
			this.createTable({
				schema: "public",
				table: "ProductDescription",
				columns: [
					col("id", "SERIAL", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("image", "text", {
						codecRef: { codecId: "pg/text@1" },
					}),
					col("order", "int4", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("productId", "int4", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("text", "text", { codecRef: { codecId: "pg/text@1" } }),
					col("title", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
				],
				constraints: [primaryKey(["id"])],
			}),
			this.createTable({
				schema: "public",
				table: "ProductSpec",
				columns: [
					col("id", "SERIAL", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("label", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("productId", "int4", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("value", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
				],
				constraints: [primaryKey(["id"])],
			}),
			this.createTable({
				schema: "public",
				table: "RefreshSession",
				columns: [
					col("createdAt", "timestamptz(3)", {
						notNull: true,
						default: fn(sql`now()`),
						codecRef: {
							codecId: "pg/timestamptz-date@1",
							typeParams: { precision: 3 },
						},
					}),
					col("expiresAt", "timestamptz(3)", {
						notNull: true,
						codecRef: {
							codecId: "pg/timestamptz-date@1",
							typeParams: { precision: 3 },
						},
					}),
					col("id", "SERIAL", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("tokenHash", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("userId", "int4", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
				],
				constraints: [primaryKey(["id"])],
			}),
			this.createTable({
				schema: "public",
				table: "User",
				columns: [
					col("birthDate", "timestamptz(3)", {
						codecRef: {
							codecId: "pg/timestamptz-date@1",
							typeParams: { precision: 3 },
						},
					}),
					col("createdAt", "timestamptz(3)", {
						notNull: true,
						default: fn(sql`now()`),
						codecRef: {
							codecId: "pg/timestamptz-date@1",
							typeParams: { precision: 3 },
						},
					}),
					col("email", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("firstName", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("id", "SERIAL", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("lastName", "text", {
						codecRef: { codecId: "pg/text@1" },
					}),
					col("middleName", "text", {
						codecRef: { codecId: "pg/text@1" },
					}),
					col("passwordHash", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("phone", "text", {
						codecRef: { codecId: "pg/text@1" },
					}),
				],
				constraints: [primaryKey(["id"])],
			}),
			this.addUnique({
				schema: "public",
				table: "CartItem",
				constraint: "CartItem_userId_productId_key",
				columns: ["userId", "productId"],
			}),
			this.addUnique({
				schema: "public",
				table: "Category",
				constraint: "Category_name_key",
				columns: ["name"],
			}),
			this.addUnique({
				schema: "public",
				table: "PasswordReset",
				constraint: "PasswordReset_tokenHash_key",
				columns: ["tokenHash"],
			}),
			this.addUnique({
				schema: "public",
				table: "RefreshSession",
				constraint: "RefreshSession_tokenHash_key",
				columns: ["tokenHash"],
			}),
			this.addUnique({
				schema: "public",
				table: "User",
				constraint: "User_email_key",
				columns: ["email"],
			}),
			this.createIndex({
				schema: "public",
				table: "Address",
				index: "Address_userId_idx_a489d58a",
				columns: ["userId"],
			}),
			this.createIndex({
				schema: "public",
				table: "CartItem",
				index: "CartItem_productId_idx_5858600a",
				columns: ["productId"],
			}),
			this.createIndex({
				schema: "public",
				table: "CartItem",
				index: "CartItem_userId_idx_a489d58a",
				columns: ["userId"],
			}),
			this.createIndex({
				schema: "public",
				table: "Order",
				index: "Order_addressId_idx_a5ddb548",
				columns: ["addressId"],
			}),
			this.createIndex({
				schema: "public",
				table: "Order",
				index: "Order_userId_idx_a489d58a",
				columns: ["userId"],
			}),
			this.createIndex({
				schema: "public",
				table: "OrderItem",
				index: "OrderItem_orderId_idx_d284871b",
				columns: ["orderId"],
			}),
			this.createIndex({
				schema: "public",
				table: "OrderItem",
				index: "OrderItem_productId_idx_5858600a",
				columns: ["productId"],
			}),
			this.createIndex({
				schema: "public",
				table: "PasswordReset",
				index: "PasswordReset_userId_idx_a489d58a",
				columns: ["userId"],
			}),
			this.createIndex({
				schema: "public",
				table: "Product",
				index: "Product_categoryId_idx_15c304f2",
				columns: ["categoryId"],
			}),
			this.createIndex({
				schema: "public",
				table: "ProductDescription",
				index: "ProductDescription_productId_idx_5858600a",
				columns: ["productId"],
			}),
			this.createIndex({
				schema: "public",
				table: "ProductSpec",
				index: "ProductSpec_productId_idx_5858600a",
				columns: ["productId"],
			}),
			this.createIndex({
				schema: "public",
				table: "RefreshSession",
				index: "RefreshSession_userId_idx_a489d58a",
				columns: ["userId"],
			}),
			this.addForeignKey({
				schema: "public",
				table: "Address",
				foreignKey: {
					name: "Address_userId_fkey",
					columns: ["userId"],
					references: {
						schema: "public",
						table: "User",
						columns: ["id"],
					},
					onDelete: "cascade",
				},
			}),
			this.addForeignKey({
				schema: "public",
				table: "CartItem",
				foreignKey: {
					name: "CartItem_productId_fkey",
					columns: ["productId"],
					references: {
						schema: "public",
						table: "Product",
						columns: ["id"],
					},
					onDelete: "cascade",
				},
			}),
			this.addForeignKey({
				schema: "public",
				table: "CartItem",
				foreignKey: {
					name: "CartItem_userId_fkey",
					columns: ["userId"],
					references: {
						schema: "public",
						table: "User",
						columns: ["id"],
					},
					onDelete: "cascade",
				},
			}),
			this.addForeignKey({
				schema: "public",
				table: "Order",
				foreignKey: {
					name: "Order_addressId_fkey",
					columns: ["addressId"],
					references: {
						schema: "public",
						table: "Address",
						columns: ["id"],
					},
					onDelete: "setNull",
				},
			}),
			this.addForeignKey({
				schema: "public",
				table: "Order",
				foreignKey: {
					name: "Order_userId_fkey",
					columns: ["userId"],
					references: {
						schema: "public",
						table: "User",
						columns: ["id"],
					},
				},
			}),
			this.addForeignKey({
				schema: "public",
				table: "OrderItem",
				foreignKey: {
					name: "OrderItem_orderId_fkey",
					columns: ["orderId"],
					references: {
						schema: "public",
						table: "Order",
						columns: ["id"],
					},
					onDelete: "cascade",
				},
			}),
			this.addForeignKey({
				schema: "public",
				table: "OrderItem",
				foreignKey: {
					name: "OrderItem_productId_fkey",
					columns: ["productId"],
					references: {
						schema: "public",
						table: "Product",
						columns: ["id"],
					},
				},
			}),
			this.addForeignKey({
				schema: "public",
				table: "PasswordReset",
				foreignKey: {
					name: "PasswordReset_userId_fkey",
					columns: ["userId"],
					references: {
						schema: "public",
						table: "User",
						columns: ["id"],
					},
					onDelete: "cascade",
				},
			}),
			this.addForeignKey({
				schema: "public",
				table: "Product",
				foreignKey: {
					name: "Product_categoryId_fkey",
					columns: ["categoryId"],
					references: {
						schema: "public",
						table: "Category",
						columns: ["id"],
					},
					onDelete: "restrict",
				},
			}),
			this.addForeignKey({
				schema: "public",
				table: "ProductDescription",
				foreignKey: {
					name: "ProductDescription_productId_fkey",
					columns: ["productId"],
					references: {
						schema: "public",
						table: "Product",
						columns: ["id"],
					},
					onDelete: "cascade",
				},
			}),
			this.addForeignKey({
				schema: "public",
				table: "ProductSpec",
				foreignKey: {
					name: "ProductSpec_productId_fkey",
					columns: ["productId"],
					references: {
						schema: "public",
						table: "Product",
						columns: ["id"],
					},
					onDelete: "cascade",
				},
			}),
			this.addForeignKey({
				schema: "public",
				table: "RefreshSession",
				foreignKey: {
					name: "RefreshSession_userId_fkey",
					columns: ["userId"],
					references: {
						schema: "public",
						table: "User",
						columns: ["id"],
					},
					onDelete: "cascade",
				},
			}),
		];
	}
}

MigrationCLI.run(import.meta.url, M);
