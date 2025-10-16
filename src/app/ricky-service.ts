import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface RickyCharacter {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  image: string;
  dead?: boolean; // local flag
}

@Injectable({ providedIn: 'root' })
export class RickyService {
  private api = 'https://rickandmortyapi.com/api/character';
  private storageKey = 'ricky_dead_characters_v1';
  private deadSubject!: BehaviorSubject<RickyCharacter[]>;
  public dead$ = () => this.deadSubject.asObservable();

  constructor() {}

  // Initialize the subject after construction
  private ensureSubject(){
    if (!this.deadSubject){
      this.deadSubject = new BehaviorSubject<RickyCharacter[]>(this.loadDeadList());
    }
  }

  async fetchPage(page = 1): Promise<{ info: any; results: RickyCharacter[] }>{
    const res = await fetch(`${this.api}?page=${page}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();

    // Build a fast lookup of dead ids and map only the needed fields
    const deadIds = new Set(this.loadDeadList().map(d => d.id));
    const results = (json.results ?? []).map((r: any) => {
      const { id, name, status, species, gender, image } = r;
      return { id, name, status, species, gender, image, dead: deadIds.has(id) } as RickyCharacter;
    });

    return { info: json.info, results };
  }

  private loadDeadList(): RickyCharacter[] {
    try{
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return [];
      return JSON.parse(raw) as RickyCharacter[];
    }catch(e){
      console.warn('could not load dead list', e);
      return [];
    }
  }

  private saveDeadList(list: RickyCharacter[]){
    try{
      localStorage.setItem(this.storageKey, JSON.stringify(list));
    }catch(e){
      console.warn('could not save dead list', e);
    }
  }

  /**
   * Mark a character as dead and persist it.
   */
  matar(c: RickyCharacter){
    const list = this.loadDeadList();
    const exists = list.find(d => d.id === c.id);
    if (!exists){
      const toSave = { ...c, dead: true };
      list.push(toSave);
      this.saveDeadList(list);
      this.ensureSubject();
      this.deadSubject.next(list);
    }
  }

  getDeadList(): RickyCharacter[]{
    return this.loadDeadList();
  }

  resucitar(id: number){
    const list = this.loadDeadList().filter(d => d.id !== id);
    this.saveDeadList(list);
    this.ensureSubject();
    this.deadSubject.next(list);
  }

  clearDead(){
    try{ localStorage.removeItem(this.storageKey); }catch(e){/*ignore*/}
    this.ensureSubject();
    this.deadSubject.next([]);
  }
}
