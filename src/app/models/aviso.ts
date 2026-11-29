// Estructura de un aviso comunitario
export interface Aviso {
  id: string;          // Identificador único
  titulo: string;      // Mínimo 5 caracteres
  descripcion: string; // Mínimo 20 caracteres
  fecha: string;       // ISO 8601, asignada automáticamente al crear
  foto: string;        // DataUrl de la fotografía capturada
}
