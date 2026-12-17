
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Apartment {
  id: number;
  name: string;
  image: string;
  price: number;
  address: string;
  district: string;
  rooms: number;
  area: number;
  floor: number;
  totalFloors: number;
  isFavorite: boolean;
  url?: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  
})
export class HomeComponent {

  apartments: Apartment[] = [
      {
  id: 1,
  name: '3-кімнатна квартира в П’ятихатках',
  image: 'https://ireland.apollo.olxcdn.com/v1/files/9ud32j1mi1bd2-UA/image;s=4080x3072',
  price: 30000,
  address: 'вул. Гацева, 1',
  district: 'П’ятихатки, БАМ',
  rooms: 3,
  area: 68.2,
  floor: 5,
  totalFloors: 9,
  isFavorite: false,
       url: 'https://www.olx.ua/d/uk/obyavlenie/d1a-prodam-3-kmnatnu-kvartiru-pyatihatki-bam-vul-gatseva-IDVPGRN.html'
    },
    {
      id: 2,
      name: 'Квартира на пр. Науки',
      image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=700&q=80',
      price: 20000,
      address: 'П’ятихатки',
      district: 'Київський',
      rooms: 1,
      area: 39,
      floor: 4,
      totalFloors: 9,
      isFavorite: false,
      url: 'https://www.olx.ua/d/uk/obyavlenie/prostornaya-1-komnatnaya-kvartira-v-pyatihatkah-ID11OeTu.html',
    },
    {
      id: 3,
      name: 'Квартира на вул. Динамівська',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=700&q=80',
      price: 30000,
      address: 'пр. Академіка Курчатова, 11',
      district: 'Київський',
      rooms: 3,
      area: 56,
      floor: 4,
      totalFloors: 5,
      isFavorite: false,
      url: 'https://www.olx.ua/d/uk/obyavlenie/3k-56m2-pyatihatki-akademika-kurchatova-pr-11-re-135170-prodazh-kvartiri-harkv-re-135170-ID10I7aS.html',
    },
    {
      id: 4,
      name: 'Квартира на вул. Героїв Праці',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=80',
      price: 27000,
      address: 'бульвар Миру, 1',
      district: 'Київський',
      rooms: 2,
      area: 47,
      floor: 2,
      totalFloors: 5,
      isFavorite: false,
      url: 'https://www.olx.ua/d/uk/obyavlenie/prodam-2-kmnatnu-kvartiru-ta-garazh-pyatihatki-zhukovskogo-ID112I56.html',
    }
  ];

  // Масив для відображення результатів пошуку
  filteredApartments: Apartment[] = [...this.apartments];

  city = 'Харків';
  type = 'Квартира';
  price = 'Будь-яка';
  area = 'Будь-яка';

  constructor() {
    const saved = this.readFavorites();
    this.apartments.forEach(a => a.isFavorite = saved.some(x => x.id === a.id));
  }

  private readFavorites(): Apartment[] {
    try { return JSON.parse(localStorage.getItem('eerror-favorites') || '[]'); }
    catch { return []; }
  }

  searchApartments(): void {
    this.filteredApartments = this.apartments.filter(a =>
      this.city === 'Харків' && this.type === 'Квартира' &&
      (this.price === 'Будь-яка' || (this.price === 'До $50 000' && a.price < 50000) ||
       (this.price === '$50 000–100 000' && a.price >= 50000 && a.price < 100000) ||
       (this.price === 'Від $100 000' && a.price >= 100000)) &&
      (this.area === 'Будь-яка' || (this.area === 'До 40 м²' && a.area < 40) ||
       (this.area === '40–70 м²' && a.area >= 40 && a.area < 70) ||
       (this.area === 'Від 70 м²' && a.area >= 70)));
    document.getElementById('apartments')?.scrollIntoView({behavior:'smooth'});
  }

  toggleFavorite(apartment: Apartment): void {
    apartment.isFavorite = !apartment.isFavorite;
    const saved = this.readFavorites().filter(a => a.id !== apartment.id);
    if (apartment.isFavorite) saved.push(apartment);
    localStorage.setItem('eerror-favorites', JSON.stringify(saved));
  }
  openApartment(apartment: Apartment): void {
  if (apartment.url) {
    window.open(apartment.url, '_blank', 'noopener,noreferrer');
  }
}
}

