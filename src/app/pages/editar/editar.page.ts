import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonInput,
  IonItem,
  IonLabel,
  IonButton
} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-editar',
  standalone: true,
  templateUrl: './editar.page.html',
  styleUrls: ['./editar.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonInput,
    IonItem,
    IonLabel,
    IonButton
  ]
})
export class EditarPage {

  index!: number;
  objetivos: any[] = [];

  titulo: string = '';
  descripcion: string = '';
  fecha: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ionViewWillEnter() {
    this.index = Number(this.route.snapshot.paramMap.get('id'));

    this.objetivos = JSON.parse(localStorage.getItem('objetivos') || '[]');

    const obj = this.objetivos[this.index];

    if (obj) {
      this.titulo = obj.titulo;
      this.descripcion = obj.descripcion;
      this.fecha = obj.fecha ?? '';
    }
  }

  guardarCambios() {
    this.objetivos[this.index] = {
      ...this.objetivos[this.index],
      titulo: this.titulo,
      descripcion: this.descripcion,
      fecha: this.fecha
    };

    localStorage.setItem('objetivos', JSON.stringify(this.objetivos));

    this.router.navigate(['/resumen']);
  }

  volver() {
    this.router.navigate(['/']);
  }
}
