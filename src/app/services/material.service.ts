import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

export interface Material {
  course_code: string;
  course_name: string;
  created_at: string;
  description: string;
  id: string;
  posted_by: string;
  posted_by_user: PostedByUser;
  professor: string;
  semester: string;
  title: string;
  url: string;
}

export interface PostedByUser{
  email: string;
  id: string;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class MaterialService {

  private readonly BASE_URL = "https://squid-app-a6n9k.ondigitalocean.app";

  constructor(
    private readonly http: HttpClient,
    private readonly authService: AuthService
  ) { }

  listAll(): Observable<Material[]>{
    return this.http.get<Material[]>(`${this.BASE_URL}/materials`, {headers: new HttpHeaders(this.authService.getAuthHeaders())});
  }

  update(materialId: string, payload: Partial<Material>): Observable<Material>{
    return this.http.put<Material>(`${this.BASE_URL}/materials/${materialId}`, payload, {
      headers: new HttpHeaders(this.authService.getAuthHeaders())
    });
  }

  create(payload: Partial<Material>): Observable<Material>{
    return this.http.post<Material>(`${this.BASE_URL}/materials`, payload, {
      headers: new HttpHeaders(this.authService.getAuthHeaders())
    });
  }

  delete(materialId: string): Observable<void>{
    return this.http.delete<void>(`${this.BASE_URL}/materials/${materialId}`, {
      headers: new HttpHeaders(this.authService.getAuthHeaders())
    });
  }

}
