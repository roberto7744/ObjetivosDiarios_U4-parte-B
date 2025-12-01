import { Component } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonDatetime,
  IonButton
} from '@ionic/angular/standalone';

import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-crear-objetivo',
  standalone: true,
  templateUrl: './crear-objetivo.page.html',
  styleUrls: ['./crear-objetivo.page.scss'],
  imports: [
    IonHeader, IonToolbar, IonTitle,
    IonContent, IonItem, IonLabel,
    IonInput, IonDatetime, IonButton,
    FormsModule
  ]
})
export class CrearObjetivoPage {

  titulo: string = '';
  descripcion: string = '';
  fecha: string = '';

  constructor(private router: Router) {}

  guardar() {
    if (!this.titulo.trim()) return;

    const nuevo = {
      titulo: this.titulo,
      descripcion: this.descripcion,
      fecha: this.fecha,
      completado: false
    };

    const actuales = JSON.parse(localStorage.getItem('objetivos') || '[]');
    actuales.push(nuevo);

    localStorage.setItem('objetivos', JSON.stringify(actuales));

    this.router.navigate(['/resumen']);
  }

  cancelar() {
    this.router.navigate(['/']);
  }
}
