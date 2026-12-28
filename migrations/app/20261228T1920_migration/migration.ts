#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/f7f51810be9180accc0a730ff902c326946af4d5c2c2507425043e97256ae0da/contract';
import startContract from '../../snapshots/f7f51810be9180accc0a730ff902c326946af4d5c2c2507425043e97256ae0da/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/f8bab77f9c46f27dfd9583327869fcdec325eaa8da33ac125cd019ec4a480d01/contract';
import endContract from '../../snapshots/f8bab77f9c46f27dfd9583327869fcdec325eaa8da33ac125cd019ec4a480d01/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'PendingRegistration',
        column: 'tokenHash',
        type: 'text',
      }),
      this.addUnique({
        schema: 'public',
        table: 'PendingRegistration',
        constraint: 'PendingRegistration_tokenHash_key',
        columns: ['tokenHash'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
