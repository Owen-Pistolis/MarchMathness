import { Component, OnInit } from '@angular/core';
import { Team } from 'src/app/interfaces/team';
import { DatabaseService } from 'src/app/services/database.service';
import { AngularFireList } from '@angular/fire/database';
@Component({
  selector: 'app-tournament',
  templateUrl: './tournament.component.html',
  styleUrls: ['./tournament.component.css']
})
export class TournamentComponent implements OnInit {

  team:Team = null;
  east_region = [];
  midwest_region = [];
  south_region = [];
  west_region = [];
  ff_11west = [];
  ff_11south = [];
  ff_16west = [];
  ff_16south = [];
  constructor(
    private dbService: DatabaseService
  ) { }
  ngOnInit(): void {
    this.dbService.getTeamsForRegion(0).valueChanges().subscribe(res => {
      this.midwest_region = res;
    });
    this.dbService.getTeamsForRegion(1).valueChanges().subscribe(res => {
      this.east_region = res;
    });
    this.dbService.getTeamsForRegion(2).valueChanges().subscribe(res => {
      this.south_region = res;
      this.south_region.forEach(team => {
        if(team.proj_seed == 11) {
          this.ff_11south.push(team);
        } else if(team.proj_seed == 16) {
          this.ff_16south.push(team);
        }
      });
    });
    this.dbService.getTeamsForRegion(3).valueChanges().subscribe(res => {
      this.west_region = res;      
      this.west_region.forEach(team => {
        if(team.proj_seed == 11) {
          this.ff_11west.push(team);
        } else if (team.proj_seed == 16) {
          this.ff_16west.push(team);
        }
      });
    });

    // this.east_region = this.dbService.getTeamsForRegion(1);

    // this.south_region = this.dbService.getTeamsForRegion(2);

    // this.west_region = this.dbService.getTeamsForRegion(3);

  }

}
