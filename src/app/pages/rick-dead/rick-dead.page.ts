import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonImg, IonButton, IonButtons } from '@ionic/angular/standalone';
import { RickyService, RickyCharacter } from '../../ricky-service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-rick-dead',
  templateUrl: './rick-dead.page.html',
  styleUrls: ['./rick-dead.page.scss'],
  standalone: true,
  imports: [IonButtons, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, IonList, IonItem, IonLabel, IonImg, IonButton],
})
export class RickDeadPage implements OnInit, OnDestroy {
  dead: RickyCharacter[] = [];
  private sub?: Subscription;

  constructor(private rickyService: RickyService){}

  ngOnInit(): void {
    this.sub = this.rickyService.dead$().subscribe(list => this.dead = list);
  }

  resucitar(id: number){
    this.rickyService.resucitar(id);
  }

  clearAll(){
    this.rickyService.clearDead();
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}
