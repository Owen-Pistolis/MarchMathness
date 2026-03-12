import { Injectable, OnInit } from '@angular/core';

import { AngularFireAuth } from '@angular/fire/auth';
import firebase from 'firebase';

@Injectable({
  providedIn: 'root'
})
export class AuthService{
  authState: any = null;

  constructor(
    private afAuth: AngularFireAuth
  ) { 
    this.afAuth.authState.subscribe( state => {
      this.authState = state;
    });
  }

  updateState(){
    this.afAuth.authState.subscribe( state => {
      this.authState = state;
    });
  }

  login() {
    this.updateState();
    console.log('Redirecting to Google login provider');

    return this.afAuth.signInWithPopup(new firebase.auth.GoogleAuthProvider());
  }

  logout() {
    this.updateState();
    return this.afAuth.signOut();
  }

  getLoggedInUser() {
    this.updateState();
    return this.afAuth.authState;
  }

  // For auth guard
  isAuthenticated(): boolean {
    this.updateState();

    return this.authState !== null;
  }
}

