import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Cita } from '../../models/cita.model';
import { CitasService } from 'src/app/services/citas.service';

@Component({
  selector: 'app-gestion-citas',
  templateUrl: './gestion-citas.page.html',
  styleUrls: ['./gestion-citas.page.scss'],
  standalone: false,
})
export class GestionCitasPage implements OnInit {
  listaCitas: Cita[] = [];
  formularioCita: FormGroup; // Definimos el grupo del formulario

  constructor(
    private citasService: CitasService,
    private fb: FormBuilder // Gestionamos el constructor de formularios
  ) {
    // Definimos las reglas de validacion segun el taller 
    this.formularioCita = this.fb.group({
      frase: ['', [Validators.required, Validators.minLength(5)]], // Minimo 5 caracteres 
      autor: ['', [Validators.required, Validators.minLength(2)]]  // Minimo 2 caracteres
    });
  }

  ngOnInit() {
    this.listaCitas = this.citasService.obtenerTodas();
  }

  agregarCita() {
    if (this.formularioCita.valid) {
      // Si el formulario es valido, lo guardamos
      this.citasService.agregarCita(this.formularioCita.value);
      this.formularioCita.reset();
      this.listaCitas = this.citasService.obtenerTodas();
    }
  }

  eliminar(index: number) {
    this.citasService.eliminarCita(index);
    this.listaCitas = this.citasService.obtenerTodas();
  }
}