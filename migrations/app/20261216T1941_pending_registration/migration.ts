#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/d8ea488b398e3fba81bac83a78c658dc24b1dcd2d83513b97056d082210b273f/contract';
import startContract from '../../snapshots/d8ea488b398e3fba81bac83a78c658dc24b1dcd2d83513b97056d082210b273f/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/f7f51810be9180accc0a730ff902c326946af4d5c2c2507425043e97256ae0da/contract';
import endContract from '../../snapshots/f7f51810be9180accc0a730ff902c326946af4d5c2c2507425043e97256ae0da/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'PendingRegistration',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('expiresAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('passwordHash', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'PendingRegistration',
        constraint: 'PendingRegistration_email_key',
        columns: ['email'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
