import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonBackButton, IonList, IonItem, IonRow, IonCol, IonGrid, IonInput, IonLabel } from '@ionic/angular/standalone';


@Component({
  selector: 'app-otrapagina',
  templateUrl: './otrapagina.page.html',
  styleUrls: ['./otrapagina.page.scss'],
  standalone: true,
  imports: [IonInput, IonGrid, IonRow, IonItem, IonButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonBackButton, IonList, IonLabel],
})
export class OtrapaginaPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

  listadoTareas: string[] = [];
  tarea: string = '';



  agregarTarea() {
    if (this.tarea.trim().length === 0) {
      return;
    }
    this.listadoTareas.push(this.tarea);
    this.tarea = '';

  }

}
