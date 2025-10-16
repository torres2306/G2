import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonMenuButton, IonList } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonHeader,
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonButton, 
    IonMenuButton, 
    RouterLink, 
    IonList,
     
  ],
})
export class HomePage {
  constructor() {}
}
