import { Injectable } from '@angular/core';
import { Component } from '@angular/core';
import { AngularFireDatabase, AngularFireList, AngularFireAction, SnapshotAction } from '@angular/fire/database';
import { Team } from'src/app/interfaces/team'
import { Observable, BehaviorSubject, Subscription, Observer } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { forEach } from 'lodash';

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {
teams:Observable<Team[]>;
favRef: AngularFireList<any>;
favorites:Observable<any>;
region: BehaviorSubject<number|null>;
seed: BehaviorSubject<number|null>;
  constructor(
     private db: AngularFireDatabase,
    ) {
      this.teams = this.db.list<Team>('teams/').valueChanges();
      this.favRef = this.db.list("favorites/");
    }


  getTeams(){
    return this.teams;
  }

  getFavorites(uid:string) {
    return this.db.list("users/" + uid + "/").valueChanges()

  }

  updateFavorites(uid:string, faves:string[]) {
    this.db.list('users/'+uid).remove();
    faves.forEach(team => {
      this.addFavoriteForUser(team, uid);
    });
  }
  getTeam(reg, seed):Observable<Team[]>{
    return null;

  }

  addFavoriteForUser(team_name:String, userId:String) {
    this.db.list('users/'+userId).push(team_name);
    console.log("Added " + team_name + " to user favorites")
  }

  removeFavoriteForUser(team_name:String, userId:String, ) {

  }
  getTeamsForRegion(reg){
    return this.db.list('teams/', ref => 
      ref.orderByChild('proj_reg').equalTo(reg))
  }
  getRegionName(reg:number) {
    if(reg == 0)
      return "Midwest";
    else if(reg == 1)
      return "East";
    else if(reg == 2)
      return "South";
    else if(reg == 3)
      return "West";
    else
      return "";
  }

  getConferenceName(conference:String) {
    if(conference == "AE") {
      return "American East Conference";
    }
    if(conference == "Amer") {
      return "American Athletic Conference";
    }
    if(conference == "A10") {
      return "Atlantic 10 Conference";
    }
    if(conference == "ACC") {
      return "Atlantic Coast Conference";
    }
    if(conference == "ASun") {
      return "Atlantic Sun Conference";
    }
    if(conference == "B12") {
      return "Big 12 Conference";
    }
    if(conference == "BE") {
      return "Big East Conference";
    }
    if(conference == "BSky") {
      return "Big Sky Conference";
    }
    if(conference == "BSth") {
      return "Big South Conference";
    }
    if(conference == "B10") {
      return "Big Ten Conference";
    }
    if(conference == "BW") {
      return "Big West Conference";
    }
    if(conference == "CAA") {
      return "Colonial Athletic Association";
    }
    if(conference == "CUSA") {
      return "Conference USA";
    }
    if(conference == "Horz") {
      return "Horizon League";
    }
    if(conference == "Ivy") {
      return "Ivy League";
    }
    if(conference == "MAAC") {
      return "Metro Atlantic Athletic Conference";
    }
    if(conference == "MAC") {
      return "Mid-American Conference";
    }
    if(conference == "MEAC") {
      return "Mid-Eastern Athletic Conference";
    }
    if(conference == "MVC") {
      return "Missouri Valley Conference";
    }
    if(conference == "MWC") {
      return "Mountain West Conference";
    }
    if(conference == "NEC") {
      return "Northeast Conference";
    }
    if(conference == "OVC") {
      return "Ohio Valley Conference";
    }
    if(conference == "P12") {
      return "Pacific-12 Conference";
    }
    if(conference == "Pat") {
      return "Patriot League";
    }
    if(conference == "SEC") {
      return "Southeastern Conference";
    }
    if(conference == "SC") {
      return "Southern Conference";
    }
    if(conference == "Slnd") {
      return "Southland Conference";
    }
    if(conference == "SWAC") {
      return "Southwestern Athletic Conference";
    }
    if(conference == "SB") {
      return "Sun Belt";
    }
    if(conference == "Sum") {
      return "The Summit League";
    }
    if(conference == "WCC") {
      return "West Coast Conference";
    }
    if(conference == "WAC") {
      return "Western Athletic Conference";
    }
    return conference;
  }
  // getConferenceName(conference:String) {
  //   var conf_dict= {
  //     "AE":"American East Conference",
  //     "Amer":"American Athletic Conference",
  //     "A10":"Atlantic 10 Conference",
  //     "ACC":"Atlantic Coast Conference",
  //     "ASun":"Atlantic Sun Conference",
  //     "B12":"Big 12 Conference",
  //     "BE":"Big East Conference",
  //     "BSky":"Big Sky Conference",
  //     "BSth":"Big South Conference",
  //     "B10":"Big Ten Conference",
  //     "BW":"Big West Conference",
  //     "CAA":"Colonial Athletic Association",
  //     "CUSA":"Conference USA",
  //     "Horz":"Horizon League",
  //     "Ivy":"Ivy League",
  //     "MAAC":"Metro Atlantic Athletic Conference",
  //     "MAC":"Mid-American Conference",
  //     "MEAC":"Mid-Eastern Athletic Conference",
  //     "MVC":"Missouri Valley Conference",
  //     "MWC":"Mountain West Conference",
  //     "NEC":"Northeast Conference",
  //     "OVC":"Ohio Valley Conference",
  //     "P12":"Pacific-12 Conference",
  //     "Pat":"Patriot League",
  //     "SEC":"Southeastern Conference",
  //     "SC":"Southern Conference",
  //     "Slnd":"Southland Conference",
  //     "SWAC":"Southwestern Athletic Conference",
  //     "SB":"Sun Belt",
  //     "Sum":"The Summit League",
  //     "WCC":"West Coast Conference",
  //     "WAC":"Western Athletic Conference"
  //   }
  //   return conf_dict[conference];
  // }

  
  // //need method to return projected opponent given team
  // getProjectedSeed(team:Team): Observable<Team[]> {
  //   var to_face_seed = 16 - team.proj_seed + 1
  //   return
  // }
  //need method to return 
}
