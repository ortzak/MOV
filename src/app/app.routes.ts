import { Routes } from '@angular/router';
import { MasculinoComponent } from './pages/masculino/masculino';
import { FemininoComponent } from './pages/feminino/feminino';
import { AdminComponent } from './pages/admin/admin';
import { MarcasComponent } from './pages/marcas/marcas';
import { HomeComponent } from './pages/home/home';
import { LandingPage } from './pages/landing-page/landing-page';

export const routes: Routes = [
  { path: '', component: LandingPage },
  { path: 'home', component: HomeComponent },
  { path: 'masculino', component: MasculinoComponent },
  { path: 'feminino', component: FemininoComponent },
  { path: 'marcas', component: MarcasComponent },
  { path: 'admin', component: AdminComponent }
];