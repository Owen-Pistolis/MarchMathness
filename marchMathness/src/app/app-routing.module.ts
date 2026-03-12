import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AngularFireAuthGuard, redirectLoggedInTo, redirectUnauthorizedTo } from '@angular/fire/auth-guard';
import { LoginComponent } from 'src/app/pages/login/login.component';
import { HomeComponent } from 'src/app/pages/home/home.component';
import { Head2headComponent } from 'src/app/pages/head2head/head2head.component';
import { TournamentComponent } from 'src/app/pages/tournament/tournament.component';
import { AboutComponent } from './pages/about/about.component';

const redirectUnauthorizedToLogin = () => redirectUnauthorizedTo(['login']);
const redirectLoggedInToHome = () => redirectLoggedInTo(['home']);

const routes: Routes = [
  {
    path: 'about',
    component: AboutComponent,
  },
  {
    path: 'tournament',
    component: TournamentComponent,
    canActivate: [ AngularFireAuthGuard ]
  },
  {
    path: 'head2head',
    component: Head2headComponent,
    canActivate: [ AngularFireAuthGuard ]
  },
  {
    path: 'home',
    component: HomeComponent,
    canActivate: [ AngularFireAuthGuard ],
    data: { authGuardPipe:  redirectUnauthorizedToLogin}
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    // redirect to 'home'
    path: '',
    redirectTo: '/login',
    pathMatch: 'full',
  },
  // {
  //   // wildcard route for a 404 page
  //   path: '**',
  //   component: PageNotFoundComponent,
  // },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
