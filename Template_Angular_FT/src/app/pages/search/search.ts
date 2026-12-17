import { HomeComponent } from '../home-component/home';
import { Component } from '@angular/core';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [HomeComponent],
  styleUrl: './search.scss',
  templateUrl: './search.html',
})
export class Search {}
