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

import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-editar-objetivo',
  standalone: true,
  templateUrl: './editar-objetivo.page.html',
  styleUrls: ['./editar-objetivo.page.scss'],
  imports: [
    IonHeader, IonToolbar, IonTitle,
    IonContent, IonItem, IonLabel,
    IonInput, IonDatetime, IonButton,
    FormsModule
  ]
})
export class EditarObjetivoPage {

  id!: number;
  titulo: string = '';
  descripcion: string = '';
  fecha: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ionViewWillEnter() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    const objetivos = JSON.parse(localStorage.getItem('objetivos') || '[]');
    const objetivo = objetivos[this.id];

    if (objetivo) {
      this.titulo = objetivo.titulo;
      this.descripcion = objetivo.descripcion;
      this.fecha = objetivo.fecha;
    }
  }

  guardar() {
    const objetivos = JSON.parse(localStorage.getItem('objetivos') || '[]');

    objetivos[this.id] = {
      titulo: this.titulo,
      descripcion: this.descripcion,
      fecha: this.fecha,
      completado: objetivos[this.id].completado
    };

    localStorage.setItem('objetivos', JSON.stringify(objetivos));

    this.router.navigate(['/resumen']);
  }

  cancelar() {
    this.router.navigate(['/resumen']);
  }
}
