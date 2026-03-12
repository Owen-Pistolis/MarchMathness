import { Component, OnInit } from '@angular/core';
import { Data } from '@angular/router';
import { Observable } from 'rxjs';
import { DatabaseService } from 'src/app/services/database.service';
import { AuthService } from 'src/app/services/auth.service';

import { Team } from 'src/app/interfaces/team';
import { ThrowStmt } from '@angular/compiler';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  teams:Team[] = [];
  fav_teams: Team[] = [];
  name:String;
  nonfav_teams: Team[] = [];
  favorites = [];
  user:string;
  constructor(
    private dbService: DatabaseService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.authService.getLoggedInUser()
    .subscribe( user => {
      this.user = user.uid;
      this.name = user.displayName;
      this.dbService.getFavorites(this.user).subscribe(res => {
        this.favorites = res;
        this.dbService.getTeams().subscribe((res: Team[]) =>{
          this.teams = res;
          this.fav_teams = [];
          this.nonfav_teams = [];
          this.teams.forEach(team => {
            if(this.favorites.indexOf(team.name) !== -1){
              this.fav_teams.push(team);
            } else {
              this.nonfav_teams.push(team);
            }
          });
    
        }, err => {
          console.log(String(err));
        });
      })
    });

  }

  add_to_favorites(team:Team) {
    this.dbService.addFavoriteForUser(team.name, this.user);
    //this.fav_teams.push(team);
    //this.nonfav_teams.splice(this.nonfav_teams.indexOf(team), 1);
  }
  remove_from_favorites(team:Team) {
    this.favorites.splice(this.favorites.indexOf(team.name), 1);
    this.dbService.updateFavorites(this.user, this.favorites);
    //this.nonfav_teams.push(team);
    //this.fav_teams.splice(this.fav_teams.indexOf(team), 1);
  }
  getStringRegion(reg):String {
    return this.dbService.getRegionName(reg);
  }

  getStringConference(conference):String {
    return this.dbService.getConferenceName(conference);
  }

  hasFavorites():Boolean {
    if (this.favorites.length > 0) return true;
    else return false;
  }
}
