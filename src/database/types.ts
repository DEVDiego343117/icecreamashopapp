export type TipoUsuario = 'cliente' | 'admin';

export interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  contraseña: string;
  tipo_usuario: TipoUsuario;
}

export interface Categoria {
  id: number;
  nombre: string;
}

export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  calorias: number;
  imagen: string;
  disponible: number;
  categoria_id: number;
  categoria_nombre?: string;
}

export interface Pedido {
  id: number;
  usuario_id: number;
  fecha: string;
  total: number;
  estado: PedidoEstado;
}

export type PedidoEstado = 'pendiente' | 'confirmado' | 'entregado' | 'cancelado';

export interface DetallePedido {
  id: number;
  pedido_id: number;
  producto_id: number;
  cantidad: number;
  subtotal: number;
  producto_nombre?: string;
  producto_imagen?: string;
}

export interface PedidoConDetalle extends Pedido {
  detalles: DetallePedido[];
}

export interface SessionUser {
  id: number;
  nombre: string;
  correo: string;
  tipo_usuario: TipoUsuario;
}
