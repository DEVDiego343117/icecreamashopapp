import {
  createUsuario,
  emailExists,
  loginUsuario,
} from '@src/database/repositories/usuarios';
import type { SessionUser } from '@src/database/types';
import { saveSession } from './sessionService';

export interface LoginResult {
  success: boolean;
  user?: SessionUser;
  error?: string;
}

export interface RegisterResult {
  success: boolean;
  user?: SessionUser;
  error?: string;
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export async function signIn(
  correo: string,
  contraseña: string,
): Promise<LoginResult> {
  if (!correo.trim() || !contraseña) {
    return { success: false, error: 'Completa todos los campos' };
  }
  if (!validateEmail(correo)) {
    return { success: false, error: 'Correo inválido' };
  }

  const user = loginUsuario(correo, contraseña);
  if (!user) {
    return { success: false, error: 'Credenciales incorrectas' };
  }

  try {
    await saveSession(user);
  } catch {
    // Login sigue funcionando aunque falle persistencia (p. ej. AsyncStorage mal enlazado)
  }
  return { success: true, user };
}

export async function signUp(
  nombre: string,
  correo: string,
  contraseña: string,
  confirmar: string,
): Promise<RegisterResult> {
  if (!nombre.trim() || !correo.trim() || !contraseña || !confirmar) {
    return { success: false, error: 'Completa todos los campos' };
  }
  if (nombre.trim().length < 2) {
    return { success: false, error: 'Nombre demasiado corto' };
  }
  if (!validateEmail(correo)) {
    return { success: false, error: 'Correo inválido' };
  }
  if (contraseña.length < 6) {
    return { success: false, error: 'La contraseña debe tener al menos 6 caracteres' };
  }
  if (contraseña !== confirmar) {
    return { success: false, error: 'Las contraseñas no coinciden' };
  }
  if (emailExists(correo)) {
    return { success: false, error: 'Este correo ya está registrado' };
  }

  const id = createUsuario(nombre, correo, contraseña);
  const user: SessionUser = {
    id,
    nombre: nombre.trim(),
    correo: correo.trim().toLowerCase(),
    tipo_usuario: 'cliente',
  };
  try {
    await saveSession(user);
  } catch {
    // Registro sigue funcionando aunque falle persistencia
  }
  return { success: true, user };
}

export async function signOut(): Promise<void> {
  const { clearSession } = await import('./sessionService');
  await clearSession();
}
