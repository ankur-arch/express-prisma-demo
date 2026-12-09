#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/370873316301f665024acc72aaeb5251fdd52c17a53bcd71b9be47fb947584e0/contract';
import endContract from '../../snapshots/370873316301f665024acc72aaeb5251fdd52c17a53bcd71b9be47fb947584e0/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/a472aae820c50a8739a415902df42a98b75db77481b3ef280626b7f1a825f8a0/contract';
import startContract from '../../snapshots/a472aae820c50a8739a415902df42a98b75db77481b3ef280626b7f1a825f8a0/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'Product',
        column: col('price', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
