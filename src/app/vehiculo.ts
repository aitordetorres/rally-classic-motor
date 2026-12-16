export interface Vehiculo {
  id: string;
  nombre: string;
  anio: number;
  categoria: string;
  potencia: number;
  historial: string;
  destacado: boolean;
  // Guardo la imagen y su crédito junto a los datos del coche.
  foto: {
    archivo: string;
    alt: string;
    autor: string;
    fuente: string;
    licencia: string;
    enlaceLicencia: string;
  };
}
