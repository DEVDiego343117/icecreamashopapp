import { getDatabase } from '../connection';
import type { Producto } from '../types';

const PRODUCT_SELECT = `
  SELECT p.*, c.nombre as categoria_nombre
  FROM productos p
  INNER JOIN categorias c ON c.id = p.categoria_id
`;

export function getAllProductos(): Producto[] {
  const db = getDatabase();
  return db.getAllSync<Producto>(
    `${PRODUCT_SELECT} WHERE p.disponible = 1 ORDER BY p.nombre`,
  );
}

export function getProductoById(id: number): Producto | null {
  const db = getDatabase();
  return (
    db.getFirstSync<Producto>(`${PRODUCT_SELECT} WHERE p.id = ?`, [id]) ??
    null
  );
}

export function getProductosByCategoria(categoriaId: number): Producto[] {
  const db = getDatabase();
  return db.getAllSync<Producto>(
    `${PRODUCT_SELECT} WHERE p.categoria_id = ? AND p.disponible = 1 ORDER BY p.nombre`,
    [categoriaId],
  );
}

export function searchProductos(query: string): Producto[] {
  const db = getDatabase();
  const term = `%${query.trim().toLowerCase()}%`;
  return db.getAllSync<Producto>(
    `${PRODUCT_SELECT}
     WHERE p.disponible = 1
       AND (LOWER(p.nombre) LIKE ? OR LOWER(p.descripcion) LIKE ?)
     ORDER BY p.nombre`,
    [term, term],
  );
}

export function getFeaturedProductos(limit = 6): Producto[] {
  const db = getDatabase();
  return db.getAllSync<Producto>(
    `${PRODUCT_SELECT} WHERE p.disponible = 1 ORDER BY p.calorias ASC LIMIT ?`,
    [limit],
  );
}

export function getPopularProductos(limit = 8): Producto[] {
  const db = getDatabase();
  return db.getAllSync<Producto>(
    `${PRODUCT_SELECT}
     WHERE p.disponible = 1
     ORDER BY p.precio DESC
     LIMIT ?`,
    [limit],
  );
}

export function createProducto(
  data: Omit<Producto, 'id' | 'categoria_nombre'>,
): number {
  const db = getDatabase();
  const result = db.runSync(
    `INSERT INTO productos (nombre, descripcion, precio, calorias, imagen, disponible, categoria_id)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      data.nombre,
      data.descripcion,
      data.precio,
      data.calorias,
      data.imagen,
      data.disponible,
      data.categoria_id,
    ],
  );
  return result.lastInsertRowId;
}

export function updateProducto(
  id: number,
  data: Partial<Omit<Producto, 'id' | 'categoria_nombre'>>,
): void {
  const current = getProductoById(id);
  if (!current) return;

  const db = getDatabase();
  db.runSync(
    `UPDATE productos SET
      nombre = ?, descripcion = ?, precio = ?, calorias = ?,
      imagen = ?, disponible = ?, categoria_id = ?
     WHERE id = ?`,
    [
      data.nombre ?? current.nombre,
      data.descripcion ?? current.descripcion,
      data.precio ?? current.precio,
      data.calorias ?? current.calorias,
      data.imagen ?? current.imagen,
      data.disponible ?? current.disponible,
      data.categoria_id ?? current.categoria_id,
      id,
    ],
  );
}

export function deleteProducto(id: number): void {
  const db = getDatabase();
  db.runSync('UPDATE productos SET disponible = 0 WHERE id = ?', [id]);
}
