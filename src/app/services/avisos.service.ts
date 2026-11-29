import { Injectable, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

import type { Aviso } from '../models/aviso';

// Servicio que centraliza el CRUD de avisos y su persistencia
@Injectable({ providedIn: 'root' })
export class AvisosService {
  // Clave con la que se guarda el arreglo de avisos en Preferences
  private readonly CLAVE_ALMACENAMIENTO = 'avisos';

  // Copia en memoria de los avisos: crearAviso/eliminarAviso la actualizan
  // al instante, para que la pantalla no tenga que esperar un nuevo viaje
  // de ida y vuelta a Preferences cada vez que vuelve a mostrarse.
  private readonly listaAvisos = signal<Aviso[]>([]);
  private cargaInicial: Promise<void> | null = null;

  // Carga los avisos guardados solo la primera vez que se necesitan
  private async asegurarCargados(): Promise<void> {
    if (!this.cargaInicial) {
      this.cargaInicial = (async () => {
        const { value } = await Preferences.get({ key: this.CLAVE_ALMACENAMIENTO });
        this.listaAvisos.set(value ? (JSON.parse(value) as Aviso[]) : []);
      })();
    }
    await this.cargaInicial;
  }

  // Lee todos los avisos guardados
  async obtenerAvisos(): Promise<Aviso[]> {
    await this.asegurarCargados();
    return this.listaAvisos();
  }

  // Crea un aviso y asigna automáticamente la fecha actual
  async crearAviso(datos: Pick<Aviso, 'titulo' | 'descripcion' | 'foto'>): Promise<Aviso> {
    await this.asegurarCargados();

    const nuevoAviso: Aviso = {
      ...datos,
      id: crypto.randomUUID(),
      fecha: new Date().toISOString(),
    };

    this.listaAvisos.update(avisos => [nuevoAviso, ...avisos]); // El más reciente queda primero
    await this.persistir();
    return nuevoAviso;
  }

  // Elimina un aviso por su id
  async eliminarAviso(id: string): Promise<void> {
    await this.asegurarCargados();
    this.listaAvisos.update(avisos => avisos.filter(aviso => aviso.id !== id));
    await this.persistir();
  }

  // Persiste el arreglo completo como texto JSON
  private async persistir(): Promise<void> {
    await Preferences.set({
      key: this.CLAVE_ALMACENAMIENTO,
      value: JSON.stringify(this.listaAvisos()),
    });
  }
}
