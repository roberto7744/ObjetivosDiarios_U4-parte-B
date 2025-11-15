import { Component } from '@angular/core';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-resumen',
  standalone: true,
  templateUrl: './resumen.page.html',
  styleUrls: ['./resumen.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonButton]
})
export class ResumenPage {

  volver() {
    window.location.href = '/';
  }

}
