import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Team } from 'src/app/interfaces/team';
import { DatabaseService } from 'src/app/services/database.service';

@Component({
  selector: 'app-head2head',
  templateUrl: './head2head.component.html',
  styleUrls: ['./head2head.component.css']
})
export class Head2headComponent implements OnInit {
  teams:Team[] = [];
  firstTeam:Team = null;
  secondTeam:Team = null;
  hhForm = this.fb.group({
    firstTeam: ['', Validators.required],
    secondTeam: ['', Validators.required],
  })
  percent: string;
  percentOpposite: string;

  constructor(
    private dbService:DatabaseService,
    private fb:FormBuilder
    ) { }

  ngOnInit(): void {
    this.dbService.getTeams().subscribe((res: Team[]) =>{
      this.teams = res;
    }, err => {
      console.log(String(err));
    });
  }
  compare():void {
    console.log("Hey!");
    this.firstTeam = this.getTeamByName(this.hhForm.value.firstTeam);
    this.secondTeam = this.getTeamByName(this.hhForm.value.secondTeam);
    if(this.firstTeam == null && this.secondTeam == null){
      alert("Both of the teams you entered are not valid!  Please enter teams in the list.");
      return;
    }else if(this.firstTeam == null){
      alert("The first team you entered is not valid!  Please enter a team in the list.");
      return;
    }else if(this.secondTeam == null){
      alert("The second team you entered is not valid!  Please enter a team in the list.");
      return;
    }
  }
  getTeamByName(team: string):Team {

    let teamToFind:Team = this.teams.find(t => t.name == team);
    return teamToFind;
  }
  
  getStringRegion(reg):String {
    return this.dbService.getRegionName(reg);
  }

  getStringConference(conference):String {
    return this.dbService.getConferenceName(conference);
  }

  getWinner():number {
    var team1 = this.firstTeam.adjo + this.secondTeam.adjd;
    var team2 = this.secondTeam.adjo + this.firstTeam.adjd;
    // convert points difference into percent advantage
    var percent = team1 - team2;
    // initial 50% confidence
    percent += 50;

    if (percent > 99.9) percent = 99.9;
    if (percent < 0.1) percent = 0.1;

    if (percent < 50) {
      this.percent = (100 - percent) + '%';
      this.percentOpposite = percent + '%';
    }
    else {
      this.percent = percent + '%';
      this.percentOpposite = (100 - percent) + '%';
    }

    return percent;
  }
}
