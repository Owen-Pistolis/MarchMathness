import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from "@angular/router";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  user: any;
  authed: boolean;

  constructor(
    private router: Router,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.authService.getLoggedInUser()
      .subscribe( user => {
        console.log(user);
        this.user = user;

        if (user) this.authed = true;
        else this.authed = false;
      });
  }

  loginGoogle() {
    console.log('Login...');
    this.authService.login().then(result => {
      console.log(this.authService.isAuthenticated());
      if (result) this.router.navigate(['/home']);
      else alert('CANT LOG IN ERROR #1');
    }).catch(err => {
      alert('CANT LOG IN ERROR #2');
    });
  }

  logout() {
    console.log('Logging out...');
    this.authService.logout();
  }

  isAuthenticated() {
    console.log(this.authService.isAuthenticated());
  }

  goHome(){
    this.router.navigate(['/home']);
  }

}
