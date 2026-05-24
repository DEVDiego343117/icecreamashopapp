import { PRODUCT_IMAGES } from '@src/constants/images';
import { getDatabase } from './connection';

export function seedDatabase(): void {
  const db = getDatabase();
  const count = db.getFirstSync<{ count: number }>(
    'SELECT COUNT(*) as count FROM productos',
  );

  if (count && count.count > 0) {
    return;
  }

  db.execSync(`
    INSERT INTO categorias (nombre) VALUES
      ('Vegano'),
      ('Keto'),
      ('Sin azúcar'),
      ('Proteico');

    INSERT INTO usuarios (nombre, correo, contraseña, tipo_usuario) VALUES
      ('Demo User', 'demo@greenscoop.com', 'demo1234', 'cliente'),
      ('Admin Green', 'admin@greenscoop.com', 'admin1234', 'admin');

    INSERT INTO productos (nombre, descripcion, precio, calorias, imagen, disponible, categoria_id) VALUES
      ('Matcha Dream', 'Helado vegano de matcha con leche de coco y vainilla natural.', 6.50, 120, '${PRODUCT_IMAGES.matcha}', 1, 1),
      ('Berry Bliss', 'Frutos rojos orgánicos, base de almendra y stevia.', 5.90, 95, '${PRODUCT_IMAGES.berry}', 1, 3),
      ('Keto Vanilla', 'Vainilla madagascar con MCT y cero azúcares añadidos.', 7.20, 180, '${PRODUCT_IMAGES.vanilla}', 1, 2),
      ('Protein Choco', 'Cacao 70%, 22g proteína whey isolate por porción.', 8.50, 210, '${PRODUCT_IMAGES.chocolate}', 1, 4),
      ('Avocado Lime', 'Aguacate cremoso con lima y edulcorante natural.', 6.00, 140, '${PRODUCT_IMAGES.avocado}', 1, 1),
      ('Coconut Keto', 'Coco tostado, monk fruit y grasas saludables.', 7.00, 165, '${PRODUCT_IMAGES.coconut}', 1, 2),
      ('Mango Zero', 'Mango alpino sin azúcar, textura sedosa.', 5.50, 88, '${PRODUCT_IMAGES.mango}', 1, 3),
      ('Peanut Power', 'Mantequilla de maní proteica con chips de cacao.', 8.00, 230, '${PRODUCT_IMAGES.peanut}', 1, 4),
      ('Pistachio Green', 'Pistacho vegano con espirulina para color natural.', 7.80, 135, '${PRODUCT_IMAGES.pistachio}', 1, 1),
      ('Blue Spirulina', 'Limón, spirulina y probióticos en cada scoop.', 6.80, 110, '${PRODUCT_IMAGES.blue}', 1, 3),
      ('Almond Crunch', 'Keto con almendras tostadas y caramelo sin azúcar.', 7.50, 195, '${PRODUCT_IMAGES.almond}', 1, 2),
      ('Strawberry Fit', 'Fresa fresca con aislado de suero y colágeno.', 8.20, 200, '${PRODUCT_IMAGES.strawberry}', 1, 4);
  `);
}
