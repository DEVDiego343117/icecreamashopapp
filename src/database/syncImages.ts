import { PRODUCT_IMAGE_KEY_BY_NAME } from '@src/constants/images';
import { getDatabase } from './connection';

const IMAGE_SYNC_VERSION = 3;

/** Migra URLs/require rotos → claves de imagen local (matcha, berry, …) */
export function syncProductImages(): void {
  const db = getDatabase();
  db.execSync(`
    CREATE TABLE IF NOT EXISTS app_meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);

  const row = db.getFirstSync<{ value: string }>(
    'SELECT value FROM app_meta WHERE key = ?',
    ['image_sync_version'],
  );

  if (row && Number(row.value) >= IMAGE_SYNC_VERSION) {
    return;
  }

  for (const [nombre, imageKey] of Object.entries(PRODUCT_IMAGE_KEY_BY_NAME)) {
    db.runSync('UPDATE productos SET imagen = ? WHERE nombre = ?', [
      imageKey,
      nombre,
    ]);
  }

  db.runSync(
    `INSERT INTO app_meta (key, value) VALUES ('image_sync_version', ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
    [String(IMAGE_SYNC_VERSION)],
  );
}
