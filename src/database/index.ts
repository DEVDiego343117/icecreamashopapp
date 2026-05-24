import { CREATE_TABLES_SQL } from './schema';
import { getDatabase } from './connection';
import { seedDatabase } from './seed';
import { syncProductImages } from './syncImages';

let initialized = false;

export async function initDatabase(): Promise<void> {
  if (initialized) {
    return;
  }

  const db = getDatabase();
  db.execSync(CREATE_TABLES_SQL);
  seedDatabase();
  syncProductImages();
  initialized = true;
}

export { getDatabase } from './connection';
export * from './types';
export * from './repositories/usuarios';
export * from './repositories/categorias';
export * from './repositories/productos';
export * from './repositories/pedidos';
