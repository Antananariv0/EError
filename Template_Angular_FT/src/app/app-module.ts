import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { CanvasCube } from './components/canvas-cube/canvas-cube';
import { CanvasHouse } from './components/canvas-house/canvas-house';
import { CanvasCharacter } from './components/canvas-character/canvas-character';
import { Levkakrut } from './components/levkakrut/levkakrut';
import { Search } from './pages/search/search';
import { Saved } from './pages/saved/saved';
import { MapHouses } from './pages/map-houses/map-houses';
import { GoogleMapsModule } from '@angular/google-maps';

import { MapSearch } from './pages/map-search/map-search';
import { ChosenOption } from './pages/chosen-option/chosen-option';

@NgModule({
  declarations: [
    App,
    CanvasCube,
    CanvasHouse,
    CanvasCharacter,
    Levkakrut,
    Search,
    Saved,
    MapHouses,
    MapSearch,
    ChosenOption,
  ],
  imports: [BrowserModule, AppRoutingModule, GoogleMapsModule ],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
