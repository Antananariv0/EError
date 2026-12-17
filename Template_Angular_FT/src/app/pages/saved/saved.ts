import { Component } from '@angular/core';

@Component({
  selector: 'app-saved',
  standalone: false,
  styleUrl: './saved.scss',
  templateUrl: './saved.html',
})
export class Saved {
  apartments: {id:number; name:string; image:string; price:number; address:string; url?:string}[] = [];
  constructor() {
    try { this.apartments = JSON.parse(localStorage.getItem('eerror-favorites') || '[]'); }
    catch { this.apartments = []; }
  }
  remove(id:number):void {
    this.apartments = this.apartments.filter(a => a.id !== id);
    localStorage.setItem('eerror-favorites', JSON.stringify(this.apartments));
  }
}
