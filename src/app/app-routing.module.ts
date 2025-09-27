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
import {ChartsComponent} from "./pages/charts/charts.component";
import {DetailsproduitsComponent} from "./pages/detailsproduits/detailsproduits.component";
import {AdminComponent} from "./admin/admin.component";
import {UnauthorizedComponent} from "./unauthorized/unauthorized.component";
import {authGuard, authGuardadmin} from "./services/auth.guard";

const routes: Routes = [
  {path:'acceuil', component:HeaderfooterComponent,canActivate:[authGuard],
  children:[
    {path:'', component: AcceuilComponent,canActivate:[authGuard]},
    {path:'users',component: UsersComponent,canActivate:[authGuard]},
    {path:'products', component:ProductsComponent,canActivate:[authGuard]},
    {path:'ajoutproduit', component:AjoutproduitComponent,canActivate:[authGuard]},
    {path:'produits', component: ProduitsComponent,canActivate:[authGuard]},
    {path:'produit/:id', component:DetailsproduitsComponent,canActivate:[authGuard]}
  ]
  },
  {path:'charts', component:ChartsComponent, canActivate:[authGuardadmin]},
  {path:'unauthorized', component:UnauthorizedComponent},
  {path:'admin', component:AdminComponent, canActivate:[authGuardadmin]},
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
