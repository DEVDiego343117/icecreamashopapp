import { getDatabase } from '../connection';
import type { SessionUser, TipoUsuario, Usuario } from '../types';

export function getUsuarioByEmail(correo: string): Usuario | null {
  const db = getDatabase();
  return (
    db.getFirstSync<Usuario>('SELECT * FROM usuarios WHERE correo = ?', [
      correo.trim().toLowerCase(),
    ]) ?? null
  );
}

export function getUsuarioById(id: number): Usuario | null {
  const db = getDatabase();
  return db.getFirstSync<Usuario>('SELECT * FROM usuarios WHERE id = ?', [
    id,
  ]) ?? null;
}

export function createUsuario(
  nombre: string,
  correo: string,
  contraseña: string,
  tipo_usuario: TipoUsuario = 'cliente',
): number {
  const db = getDatabase();
  const result = db.runSync(
    'INSERT INTO usuarios (nombre, correo, contraseña, tipo_usuario) VALUES (?, ?, ?, ?)',
    [nombre.trim(), correo.trim().toLowerCase(), contraseña, tipo_usuario],
  );
  return result.lastInsertRowId;
}

export function loginUsuario(
  correo: string,
  contraseña: string,
): SessionUser | null {
  const user = getUsuarioByEmail(correo);
  if (!user || user.contraseña !== contraseña) {
    return null;
  }
  return {
    id: user.id,
    nombre: user.nombre,
    correo: user.correo,
    tipo_usuario: user.tipo_usuario,
  };
}

export function emailExists(correo: string): boolean {
  return getUsuarioByEmail(correo) !== null;
}
