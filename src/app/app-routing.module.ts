import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {HeaderfooterComponent} from "./headerfooter/headerfooter.component";
import {LoginComponent} from "./login/login.component";
import {AcceuilComponent} from "./acceuil/acceuil.component";
import {UsersComponent} from "./users/users.component";
import {ProductsComponent} from "./products/products.component";
import {NotfoundComponent} from "./notfound/notfound.component";
import {ModalComponent} from "./modal/modal.component";
import {AjoutproduitComponent} from "./pages/ajoutproduit/ajoutproduit.component";
import {ProduitsComponent} from "./pages/produits/produits.component";

const routes: Routes = [
  {path:'acceuil', component:HeaderfooterComponent,
  children:[
    {path:'', component: AcceuilComponent},
    {path:'users',component: UsersComponent},
    {path:'products', component:ProductsComponent},
    {path:'ajoutproduit', component:AjoutproduitComponent},
    {path:'produits', component: ProduitsComponent}
  ]
  },
  {path:'modal', component:ModalComponent},
  {path:'login', component:LoginComponent},
  {path:'' ,redirectTo:'acceuil', pathMatch:'full'},
  {path:'notfound',component:NotfoundComponent},
  {path:'**', redirectTo:'notfound'},

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
