import { Injectable } from '@angular/core';
import { Cita } from '../models/cita.model';
import { Storage } from '@ionic/storage-angular';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class CitasService {
  private _storage: Storage | null = null;
  private listaCitas: Cita[] = [];
  private readonly CLAVE_CONFIG = 'config_borrado_inicio';

  // Variable para manejar el estado del permiso de borrado en el inicio
  private permitiendoBorrar: boolean = false;

  constructor(private storage: Storage) {
    this.init();
  }

  async init() {
    const storage = await this.storage.create();
    this._storage = storage;
    await this.cargarCitas();
  }

  async cargarCitas() {
    const citasGuardadas = await this._storage?.get('citas');
    const yaIniciado = await this._storage?.get('ya_iniciado');

    if (citasGuardadas) {
      // Si hay datos (aunque sea una lista vacia []), los usamos
      this.listaCitas = citasGuardadas;
    } else if (!yaIniciado) {
      // SOLO si es la primera vez absoluta y no hay nada guardado
      this.listaCitas = [
        { frase: 'El fracaso es el mejor maestro.', autor: 'Yoda' },
        { frase: 'Tus ojos pueden engañarte; no confíes en ellos.', autor: 'Obi-Wan Kenobi' },
        { frase: 'Tu enfoque determina tu realidad.', autor: 'Qui-Gon Jinn' },
        { frase: 'El poder viene en respuesta a una necesidad, no a un deseo. Tienes que crear esa necesidad.', autor: 'Goku' },
        { frase: 'Incluso un guerrero de clase baja puede superar a la élite si se esfuerza lo suficiente.', autor: 'Goku' },
      ];
      await this._storage?.set('citas', this.listaCitas);
      await this._storage?.set('ya_iniciado', true);
    } else {
      // Si ya se inicio antes pero no hay citas (porque se borraron), lista vacia
      this.listaCitas = [];
    }
  }

  obtenerTodas() {
    return this.listaCitas;
  }

  obtenerAleatoria(): Cita {
    if (this.listaCitas.length === 0) {
      return { frase: 'No hay citas disponibles. ¡Agrega una!', autor: 'Sistema' };
    }
    const indice = Math.floor(Math.random() * this.listaCitas.length);
    return this.listaCitas[indice];
  }

  async agregarCita(nueva: Cita) {
    this.listaCitas.push(nueva);
    await this._storage?.set('citas', this.listaCitas);
    // Aseguramos que se marque como iniciado si el usuario agrega una cita antes de cualquier cosa
    await this._storage?.set('ya_iniciado', true);
  }

  async eliminarCita(index: number) {
    this.listaCitas.splice(index, 1);
    await this._storage?.set('citas', this.listaCitas);
  }

  async setPermisoBorrar(valor: boolean) {
    this.permitiendoBorrar = valor;
    await Preferences.set({
      key: 'permiso_borrar_inicio',
      value: valor.toString()
    });
  }

  async getPermisoBorrar(): Promise<boolean> {
    const { value } = await Preferences.get({ key: 'permiso_borrar_inicio' });
    this.permitiendoBorrar = value === 'true';
    return this.permitiendoBorrar;
  }

  async eliminarCitaActual(cita: Cita) {
    const index = this.listaCitas.findIndex(c => c.frase === cita.frase);
    if (index > -1) {
      this.listaCitas.splice(index, 1);
      await this._storage?.set('citas', this.listaCitas);
    }
  }

  async borrarTodo() {
    this.listaCitas = [];
    // Guardamos la lista vacia para que cargarCitas sepa que el usuario la vacio a proposito
    await this._storage?.set('citas', []);
    await this._storage?.set('ya_iniciado', true);

    await Preferences.set({
      key: this.CLAVE_CONFIG,
      value: 'true'
    });
  }
}