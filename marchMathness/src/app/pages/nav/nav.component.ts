import { Component, OnInit } from '@angular/core';
import { Router } from "@angular/router";
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})
export class NavComponent implements OnInit {
  user: any;
  authed: boolean;
  url: string;

  constructor(
    private router: Router,
    private authService: AuthService
    ) { }

  ngOnInit(): void {
    this.authService.getLoggedInUser()
      .subscribe( user => {
        this.user = user;

        if (user) this.authed = true;
        else this.authed = false;
      });

    this.url = this.router.url;
  }

  navigate(url: string) {
    this.router.navigate([url]);
  }

  logout() {
    console.log('logging out...');
    this.authService.logout();
    this.router.navigate(['/login']);
  }

}
