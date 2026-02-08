export interface Producto {
  id?: string;
  nombre: string;
  precio: number;
  categoria: string;
  descripcion: string;
  imagen: string; // <-- Agrega esta línea si no está
}