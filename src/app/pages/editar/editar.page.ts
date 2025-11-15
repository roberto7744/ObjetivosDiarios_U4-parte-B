import { Component } from '@angular/core';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-editar',
  standalone: true,
  templateUrl: './editar.page.html',
  styleUrls: ['./editar.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonButton]
})
export class EditarPage {

  volver() {
    window.location.href = '/';
  }

}
