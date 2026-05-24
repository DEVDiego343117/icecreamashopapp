import { PRODUCT_IMAGE_KEY_BY_NAME } from '@src/constants/images';
import { getDatabase } from './connection';

const PRODUCTS = [
  {
    nombre: 'Matcha Dream',
    descripcion: 'Helado vegano de matcha con leche de coco y vainilla natural.',
    precio: 6.5,
    calorias: 120,
    categoria_id: 1,
  },
  {
    nombre: 'Berry Bliss',
    descripcion: 'Frutos rojos orgánicos, base de almendra y stevia.',
    precio: 5.9,
    calorias: 95,
    categoria_id: 3,
  },
  {
    nombre: 'Keto Vanilla',
    descripcion: 'Vainilla madagascar con MCT y cero azúcares añadidos.',
    precio: 7.2,
    calorias: 180,
    categoria_id: 2,
  },
  {
    nombre: 'Protein Choco',
    descripcion: 'Cacao 70%, 22g proteína whey isolate por porción.',
    precio: 8.5,
    calorias: 210,
    categoria_id: 4,
  },
  {
    nombre: 'Avocado Lime',
    descripcion: 'Aguacate cremoso con lima y edulcorante natural.',
    precio: 6.0,
    calorias: 140,
    categoria_id: 1,
  },
  {
    nombre: 'Coconut Keto',
    descripcion: 'Coco tostado, monk fruit y grasas saludables.',
    precio: 7.0,
    calorias: 165,
    categoria_id: 2,
  },
  {
    nombre: 'Mango Zero',
    descripcion: 'Mango alpino sin azúcar, textura sedosa.',
    precio: 5.5,
    calorias: 88,
    categoria_id: 3,
  },
  {
    nombre: 'Peanut Power',
    descripcion: 'Mantequilla de maní proteica con chips de cacao.',
    precio: 8.0,
    calorias: 230,
    categoria_id: 4,
  },
  {
    nombre: 'Pistachio Green',
    descripcion: 'Pistacho vegano con espirulina para color natural.',
    precio: 7.8,
    calorias: 135,
    categoria_id: 1,
  },
  {
    nombre: 'Blue Spirulina',
    descripcion: 'Limón, spirulina y probióticos en cada scoop.',
    precio: 6.8,
    calorias: 110,
    categoria_id: 3,
  },
  {
    nombre: 'Almond Crunch',
    descripcion: 'Keto con almendras tostadas y caramelo sin azúcar.',
    precio: 7.5,
    calorias: 195,
    categoria_id: 2,
  },
  {
    nombre: 'Strawberry Fit',
    descripcion: 'Fresa fresca con aislado de suero y colágeno.',
    precio: 8.2,
    calorias: 200,
    categoria_id: 4,
  },
] as const;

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
  `);

  for (const p of PRODUCTS) {
    const imageKey = PRODUCT_IMAGE_KEY_BY_NAME[p.nombre];
    db.runSync(
      `INSERT INTO productos (nombre, descripcion, precio, calorias, imagen, disponible, categoria_id)
       VALUES (?, ?, ?, ?, ?, 1, ?)`,
      [p.nombre, p.descripcion, p.precio, p.calorias, imageKey, p.categoria_id],
    );
  }
}
