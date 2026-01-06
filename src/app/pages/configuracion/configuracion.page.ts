import { Component, OnInit } from '@angular/core';
import { CitasService } from 'src/app/services/citas.service';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-configuracion',
  templateUrl: './configuracion.page.html',
  styleUrls: ['./configuracion.page.scss'],
  standalone: false,
})
export class ConfiguracionPage implements OnInit {

  // Variable para vincular con el switch en el HTML
  permitirBorrar: boolean = false;

  constructor(
    private citasService: CitasService,
    private alertController: AlertController
  ) { }

  // Usamos ngOnInit para cargar la preferencia apenas entramos a la pagina
  async ngOnInit() {
    this.permitirBorrar = await this.citasService.getPermisoBorrar();
  }

  // Funcion se dispara cada vez que el usuario mueve el Toggle
  async cambiarConfiguracion() {
    await this.citasService.setPermisoBorrar(this.permitirBorrar);
  }

  // Funcion de borrado masivo de citas
  async confirmarBorrado() {
    const alert = await this.alertController.create({
      header: 'Confirmar',
      message: '¿Estás seguro de borrar todas las citas?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Borrar',
          handler: () => {
            this.citasService.borrarTodo();
          }
        }
      ]
    });
    await alert.present();
  }
}