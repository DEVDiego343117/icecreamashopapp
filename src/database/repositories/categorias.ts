import { getDatabase } from '../connection';
import type { Categoria } from '../types';

export function getAllCategorias(): Categoria[] {
  const db = getDatabase();
  return db.getAllSync<Categoria>('SELECT * FROM categorias ORDER BY nombre');
}

export function getCategoriaById(id: number): Categoria | null {
  const db = getDatabase();
  return db.getFirstSync<Categoria>('SELECT * FROM categorias WHERE id = ?', [
    id,
  ]) ?? null;
}

export function createCategoria(nombre: string): number {
  const db = getDatabase();
  const result = db.runSync('INSERT INTO categorias (nombre) VALUES (?)', [
    nombre.trim(),
  ]);
  return result.lastInsertRowId;
}

export function updateCategoria(id: number, nombre: string): void {
  const db = getDatabase();
  db.runSync('UPDATE categorias SET nombre = ? WHERE id = ?', [
    nombre.trim(),
    id,
  ]);
}

export function deleteCategoria(id: number): void {
  const db = getDatabase();
  db.runSync('DELETE FROM categorias WHERE id = ?', [id]);
}
