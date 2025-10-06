import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Produit } from './produit/produit';
import { Ajouterproduit } from './ajouterproduit/ajouterproduit';

const routes: Routes = [
  {path:'prod', component:Produit},
  {path:"Ajouter",component:Ajouterproduit},
  {path:'', redirectTo:'prod', pathMatch:'full'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
