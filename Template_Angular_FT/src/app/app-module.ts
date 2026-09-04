import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { CanvasCube } from './components/canvas-cube/canvas-cube';
import { CanvasHouse } from './components/canvas-house/canvas-house';
import { CanvasCharacter } from './components/canvas-character/canvas-character';

@NgModule({
  declarations: [App, CanvasCube, CanvasHouse, CanvasCharacter],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
