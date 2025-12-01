import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface UserProfile {
  _id: string;
  name: string;
  email: string;
  bio: string;
  photo: string;
}
@Injectable({
  providedIn: 'root'
})
export class UserProfileService {
  private apiUrl = 'http://localhost:3000/api/profiles';

  constructor(private http: HttpClient) { }

  getProfiles(): Observable<UserProfile[]> {
    return this.http.get<UserProfile[]>(this.apiUrl);
  }


}
