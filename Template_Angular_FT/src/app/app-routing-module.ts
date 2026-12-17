import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home-component/home';
import { Search } from './pages/search/search';
import { Saved } from './pages/saved/saved';
import { MapSearch } from './pages/map-search/map-search';
import { ChosenOption } from './pages/chosen-option/chosen-option';
import { MapHouses } from './pages/map-houses/map-houses';

const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'home-component', redirectTo: '', pathMatch: 'full' },
  { path: 'search', component: Search },
  { path: 'saved', component: Saved },
  { path: 'map-search', component: MapSearch },
  { path: 'chosen-option', component: ChosenOption },
  { path: 'map', component: MapHouses }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
