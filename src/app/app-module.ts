import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navabar } from './navabar/navabar';
import { Produit } from './produit/produit';
import { Detailproduit } from './detailproduit/detailproduit';
import { Ajouterproduit } from './ajouterproduit/ajouterproduit';
import { Updateproduit } from './updateproduit/updateproduit';

@NgModule({
  declarations: [
    App,
    Navabar,
    Produit,
    Detailproduit,
    Ajouterproduit,
    Updateproduit
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
