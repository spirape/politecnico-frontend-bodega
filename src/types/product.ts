export interface Product {
  id_producto: number;
  nombre: string;
  descripcion: string;
  precio: string;
  existencias: number;
  sku: string | null;
  fecha_creacion: string;
  fecha_actualizacion: string | null;
}
