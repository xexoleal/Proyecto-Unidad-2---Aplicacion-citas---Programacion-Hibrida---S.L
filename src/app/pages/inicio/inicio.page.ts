// Se importan las citas y servicios
import { Component } from '@angular/core';
import { Cita } from '../../models/cita.model';
import { CitasService } from 'src/app/services/citas.service';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: false,
})
export class InicioPage {

  // Variable para guardar la cita que vamos a mostrar
  citaActual: Cita | null = null;

  // Variable para saber si mostramos el boton de borrar o no
  puedeBorrar: boolean = false;

  // Inyectamos el servicio en el constructor
  constructor(private citasService: CitasService) { }

  // Usamos ionViewWillEnter para que se ejecute cada vez que entramos a la pestaña
  async ionViewWillEnter() {
    // Aqui esperamos primero a que el servicio cargue los datos del Storage/SQLite
    await this.citasService.init();

    // Consultamos el permiso que guardamos en Preferences
    this.puedeBorrar = await this.citasService.getPermisoBorrar();

    // Obtenemos una cita nueva cada vez que el usuario vuelve a esta pantalla
    this.citaActual = this.citasService.obtenerAleatoria();
  }

  // Logica para el boton "Otra cita"
  siguienteCita() {
    this.citaActual = this.citasService.obtenerAleatoria();
  }

  // Funcion para borrar la cita que se esta viendo actualmente
  async borrarCitaActual() {
    if (this.citaActual) {
      // Llamamos al servicio para eliminarla de SQLite
      await this.citasService.eliminarCitaActual(this.citaActual);
      // Despues de borrarla, saltamos a la siguiente cita disponible
      this.siguienteCita();
    }
  }
}