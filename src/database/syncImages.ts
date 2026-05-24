import { PRODUCT_IMAGES } from '@src/constants/images';
import { getDatabase } from './connection';

const PRODUCT_IMAGE_MAP: Record<string, string> = {
  'Matcha Dream': PRODUCT_IMAGES.matcha,
  'Berry Bliss': PRODUCT_IMAGES.berry,
  'Keto Vanilla': PRODUCT_IMAGES.vanilla,
  'Protein Choco': PRODUCT_IMAGES.chocolate,
  'Avocado Lime': PRODUCT_IMAGES.avocado,
  'Coconut Keto': PRODUCT_IMAGES.coconut,
  'Mango Zero': PRODUCT_IMAGES.mango,
  'Peanut Power': PRODUCT_IMAGES.peanut,
  'Pistachio Green': PRODUCT_IMAGES.pistachio,
  'Blue Spirulina': PRODUCT_IMAGES.blue,
  'Almond Crunch': PRODUCT_IMAGES.almond,
  'Strawberry Fit': PRODUCT_IMAGES.strawberry,
};

const IMAGE_SYNC_VERSION = 2;

/** Solo reescribe URLs cuando subimos la versión (p. ej. migración Unsplash → Pexels) */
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

  for (const [nombre, imagen] of Object.entries(PRODUCT_IMAGE_MAP)) {
    db.runSync('UPDATE productos SET imagen = ? WHERE nombre = ?', [imagen, nombre]);
  }

  db.runSync(
    `INSERT INTO app_meta (key, value) VALUES ('image_sync_version', ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
    [String(IMAGE_SYNC_VERSION)],
  );
}
