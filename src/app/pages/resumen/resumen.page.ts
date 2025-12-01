import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';   // <<< NECESARIO PARA *ngIf y *ngFor
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonButton
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-resumen',
  standalone: true,
  templateUrl: './resumen.page.html',
  styleUrls: ['./resumen.page.scss'],
  imports: [
    CommonModule,        // <<< AGREGA ESTO
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonButton
  ]
})
export class ResumenPage {

  objetivos: any[] = [];

  constructor() {}

  ionViewWillEnter() {
    this.cargarObjetivos();
  }

  cargarObjetivos() {
    this.objetivos = JSON.parse(localStorage.getItem('objetivos') || '[]');
  }

  marcarCompletado(item: any) {
    item.completado = true;
    localStorage.setItem('objetivos', JSON.stringify(this.objetivos));
  }

  limpiarTodo() {
    localStorage.removeItem('objetivos');
    this.objetivos = [];
  }

  volver() {
    window.history.back();
  }
}
