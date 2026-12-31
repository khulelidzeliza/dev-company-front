import { Routes } from '@angular/router';
import { HomePageComponent } from './layout/features/home/home-page/home-page.component';
import { AboutPageComponent } from './layout/features/about/about-page/about-page.component';
import { DevelopersPageComponent } from './layout/features/developers/developers-page/developers-page.component';
import { ContactPageComponent } from './layout/features/contact/contact-page/contact-page.component';
import { DeveloperPageComponent } from './layout/features/developer-detail/developer-page/developer-page.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomePageComponent },
  { path: 'aboutus', component: AboutPageComponent },
  { path: 'developers', component: DevelopersPageComponent },
  { path: 'developer/:id', component: DeveloperPageComponent },
  { path: 'contact', component: ContactPageComponent },
  { path: '**', redirectTo: 'home' },
];
