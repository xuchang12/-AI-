export interface QueryResult<Row = Record<string, unknown>> {
  rows: Row[];
}

export interface DatabaseAdapter {
  query<Row = Record<string, unknown>>(sql: string, params?: unknown[]): Promise<QueryResult<Row>>;
  execute(sql: string, params?: unknown[]): Promise<void>;
}

export class MemoryDatabaseAdapter implements DatabaseAdapter {
  private readonly statements: Array<{ sql: string; params: unknown[] }> = [];

  async query<Row = Record<string, unknown>>(sql: string, params: unknown[] = []): Promise<QueryResult<Row>> {
    this.statements.push({ sql, params });
    return { rows: [] };
  }

  async execute(sql: string, params: unknown[] = []) {
    this.statements.push({ sql, params });
  }

  getHistory() {
    return [...this.statements];
  }
}

let adapter: DatabaseAdapter | null = null;

export function getDatabaseAdapter() {
  if (!adapter) {
    adapter = new MemoryDatabaseAdapter();
  }

  return adapter;
}
