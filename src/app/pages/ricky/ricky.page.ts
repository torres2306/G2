import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonBackButton, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonImg, IonButtons } from '@ionic/angular/standalone';
import { RickyService, RickyCharacter } from '../../ricky-service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-ricky',
  templateUrl: './ricky.page.html',
  styleUrls: ['./ricky.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonBackButton, IonButton, IonCard, IonCardContent, IonImg, IonButtons],
})
export class RickyPage implements OnInit, OnDestroy {

  characters: RickyCharacter[] = [];
  showDead = false;
  loading = false;
  private sub?: Subscription;

  constructor(private rickyService: RickyService) { }

  ngOnInit() {
  }

  async cargar(){
    try{
      this.loading = true;
      const { results } = await this.rickyService.fetchPage(1);
      this.characters = results;
      // subscribe to dead changes to keep UI in sync
      this.ensureSubscription();
    }catch(err){
      console.error('fetch error', err);
    }finally{
      this.loading = false;
    }
  }

  matar(c: RickyCharacter){
    this.rickyService.matar(c);
    c.dead = true; // keep local state updated for immediate UI feedback
  }

  toggleVerMuertos(){
    this.showDead = !this.showDead;
  }

  ensureSubscription(){
    if (this.sub) return;
    this.sub = this.rickyService.dead$().subscribe(deadList => {
      const deadIds = new Set(deadList.map(d => d.id));
      this.characters.forEach(c => c.dead = deadIds.has(c.id));
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

}

