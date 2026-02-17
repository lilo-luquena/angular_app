import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GithubService } from '../../services/github.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-github-users',
  imports: [FormsModule, CommonModule],
  templateUrl: './github-users.component.html',
  styleUrl: './github-users.component.scss'
})
export class GithubUsersComponent {

  username = '';
  catFact = '';
  userData: any = null;
  errorMessage = '';

  constructor(private readonly gitHubService: GithubService){
    //console.log(this.gitHubService.getCatFact());
    this.gitHubService.getCatFact().subscribe({
      next: (data) => {
        console.log(data.data[0]);
        this.catFact = data.data[0];
      }
    });
  }

  searchUser(){
    // console.log("Search clicked");
    // console.log(this.username);
    this.gitHubService.getUser(this.username).subscribe({
      next: (data) => {
        console.log(data);
        this.userData = data;
        this.errorMessage = '';
      },
      error: () => {
        this.userData = null;
        this.errorMessage = "User not Found!";
      }
    });
  }
}
