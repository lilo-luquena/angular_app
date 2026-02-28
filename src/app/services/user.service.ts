import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { AuthService, User } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private readonly BASE_URL = "https://squid-app-a6n9k.ondigitalocean.app";

  constructor(
    private readonly http: HttpClient,
    private readonly authService: AuthService
  ) {}

  /**
   * GET /me
   * Returns the authenticated user's data.
   */
  getMe(): Observable<User> {
    return this.http.get<User>(`${this.BASE_URL}/me`, {
      headers: new HttpHeaders(this.authService.getAuthHeaders())
    }).pipe(
      tap((user) => this.authService.setCurrentUser(user))
    );
  }
}
