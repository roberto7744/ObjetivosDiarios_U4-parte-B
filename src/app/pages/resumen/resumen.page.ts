import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonButton,
  IonCheckbox
} from '@ionic/angular/standalone';

import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-resumen',
  standalone: true,
  templateUrl: './resumen.page.html',
  styleUrls: ['./resumen.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonButton,
    IonCheckbox
  ]
})
export class ResumenPage {

  objetivos: any[] = [];

  constructor(
    private alertController: AlertController,
    private router: Router
  ) {}

  ionViewWillEnter() {
    this.cargarObjetivos();
  }

  cargarObjetivos() {
    this.objetivos = JSON.parse(localStorage.getItem('objetivos') || '[]');
  }

  guardarCambios() {
    localStorage.setItem('objetivos', JSON.stringify(this.objetivos));
  }

  async confirmarEliminar(index: number) {
    const alert = await this.alertController.create({
      header: 'Eliminar objetivo',
      message: '¿Estás seguro de eliminar este objetivo?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          handler: () => this.eliminar(index)
        }
      ]
    });

    await alert.present();
  }

  eliminar(index: number) {
    this.objetivos.splice(index, 1);
    this.guardarCambios();
  }

  limpiarTodo() {
    localStorage.removeItem('objetivos');
    this.objetivos = [];
  }

  volver() {
    this.router.navigate(['/']);
  }
}
