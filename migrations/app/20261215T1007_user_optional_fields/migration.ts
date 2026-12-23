#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/a9ec71ea87a7085d6d102f8eecac2ee72c20048212b29b8975d5050b7beeb07e/contract';
import startContract from '../../snapshots/a9ec71ea87a7085d6d102f8eecac2ee72c20048212b29b8975d5050b7beeb07e/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/d8ea488b398e3fba81bac83a78c658dc24b1dcd2d83513b97056d082210b273f/contract';
import endContract from '../../snapshots/d8ea488b398e3fba81bac83a78c658dc24b1dcd2d83513b97056d082210b273f/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropNotNull({ schema: 'public', table: 'User', column: 'birthDate' }),
      this.dropNotNull({ schema: 'public', table: 'User', column: 'firstName' }),
      this.dropNotNull({ schema: 'public', table: 'User', column: 'lastName' }),
      this.dropNotNull({ schema: 'public', table: 'User', column: 'middleName' }),
      this.dropNotNull({ schema: 'public', table: 'User', column: 'phone' }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
