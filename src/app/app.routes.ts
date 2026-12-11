import { Routes } from '@angular/router';
import { HomePageComponent } from './features/home/home-page/home-page.component';
import { ServicesGridComponent } from './features/home/components/services-grid/services-grid.component';
import { AboutPageComponent } from './features/about/about-page/about-page.component';
import { DevelopersPageComponent } from './features/developers/developers-page/developers-page.component';
import { ContactPageComponent } from './features/contact/contact-page/contact-page.component';
import { DeveloperPageComponent } from './features/developer-detail/developer-page/developer-page.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomePageComponent },
  { path: 'services', component: ServicesGridComponent },
  { path: 'aboutus', component: AboutPageComponent },
  { path: 'developers', component: DevelopersPageComponent },
  { path: 'developer', component: DeveloperPageComponent },
  { path: 'contact', component: ContactPageComponent },
];
