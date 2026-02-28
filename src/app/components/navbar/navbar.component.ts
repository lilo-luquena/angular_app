import { Component, OnDestroy, OnInit } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { filter, Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit, OnDestroy {

  currentUser: User | null = null
  isLoggedIn = false;
  private sub?: Subscription;

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router
  ){ }

  ngOnInit(){
    this.updateAuthState()
    this.sub = this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => this.updateAuthState());
  }

  logout(){
    this.authService.clearToken();
    this.router.navigate(['/login']);
  }

  updateAuthState(){
    this.currentUser = this.authService.getCurrentUser();
    this.isLoggedIn = !!this.authService.getToken();
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}
