import { getDatabase } from '../connection';
import type {
  DetallePedido,
  Pedido,
  PedidoConDetalle,
  PedidoEstado,
} from '../types';

export interface CreatePedidoItem {
  producto_id: number;
  cantidad: number;
  subtotal: number;
}

export function createPedido(
  usuarioId: number,
  items: CreatePedidoItem[],
  total: number,
): number {
  const db = getDatabase();
  const fecha = new Date().toISOString();

  db.execSync('BEGIN TRANSACTION');
  try {
    const pedidoResult = db.runSync(
      'INSERT INTO pedidos (usuario_id, fecha, total, estado) VALUES (?, ?, ?, ?)',
      [usuarioId, fecha, total, 'confirmado'],
    );
    const pedidoId = pedidoResult.lastInsertRowId;

    for (const item of items) {
      db.runSync(
        `INSERT INTO detalle_pedido (pedido_id, producto_id, cantidad, subtotal)
         VALUES (?, ?, ?, ?)`,
        [pedidoId, item.producto_id, item.cantidad, item.subtotal],
      );
    }

    db.execSync('COMMIT');
    return pedidoId;
  } catch (error) {
    db.execSync('ROLLBACK');
    throw error;
  }
}

export function getPedidosByUsuario(usuarioId: number): Pedido[] {
  const db = getDatabase();
  return db.getAllSync<Pedido>(
    'SELECT * FROM pedidos WHERE usuario_id = ? ORDER BY fecha DESC',
    [usuarioId],
  );
}

export function getPedidoById(pedidoId: number): Pedido | null {
  const db = getDatabase();
  return db.getFirstSync<Pedido>('SELECT * FROM pedidos WHERE id = ?', [
    pedidoId,
  ]) ?? null;
}

export function getDetallePedido(pedidoId: number): DetallePedido[] {
  const db = getDatabase();
  return db.getAllSync<DetallePedido>(
    `SELECT d.*, p.nombre as producto_nombre, p.imagen as producto_imagen
     FROM detalle_pedido d
     INNER JOIN productos p ON p.id = d.producto_id
     WHERE d.pedido_id = ?`,
    [pedidoId],
  );
}

export function getPedidoConDetalle(
  pedidoId: number,
): PedidoConDetalle | null {
  const pedido = getPedidoById(pedidoId);
  if (!pedido) return null;

  return {
    ...pedido,
    detalles: getDetallePedido(pedidoId),
  };
}

export function updatePedidoEstado(
  pedidoId: number,
  estado: PedidoEstado,
): void {
  const db = getDatabase();
  db.runSync('UPDATE pedidos SET estado = ? WHERE id = ?', [estado, pedidoId]);
}
