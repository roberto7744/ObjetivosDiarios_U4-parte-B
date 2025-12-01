import { Component, EventEmitter, Output } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonInput,
  IonItem,
  IonLabel,
  IonIcon
} from '@ionic/angular/standalone';

import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-crear-objetivo',
  standalone: true,
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Nuevo Objetivo</ion-title>

        <!-- Botón cerrar -->
        <ion-button fill="clear" slot="end" (click)="cerrar()">
          <ion-icon name="close-outline"></ion-icon>
        </ion-button>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding" [fullscreen]="true">

      <ion-item>
        <ion-label position="floating">Título del Objetivo</ion-label>
        <ion-input [(ngModel)]="titulo"></ion-input>
      </ion-item>

      <ion-item>
        <ion-label position="floating">Descripción</ion-label>
        <ion-input [(ngModel)]="descripcion"></ion-input>
      </ion-item>

      <!-- Espaciado -->
      <div style="height: 20px;"></div>

      <ion-button expand="block" color="success" (click)="guardar()">
        Guardar
      </ion-button>

      <ion-button expand="block" color="medium" (click)="cerrar()">
        Cancelar
      </ion-button>

    </ion-content>
  `,
  imports: [
    IonHeader, IonToolbar, IonTitle,
    IonContent, IonButton, IonInput,
    IonItem, IonLabel, IonIcon,
    FormsModule
  ]
})
export class CrearObjetivoModal {

  titulo: string = '';
  descripcion: string = '';

  @Output() onGuardar = new EventEmitter<any>();
  @Output() onCerrar = new EventEmitter<void>();

  guardar() {
    if (!this.titulo.trim()) return;

    this.onGuardar.emit({
      titulo: this.titulo,
      descripcion: this.descripcion
    });

    this.titulo = '';
    this.descripcion = '';
  }

  cerrar() {
    this.onCerrar.emit();
  }
}
