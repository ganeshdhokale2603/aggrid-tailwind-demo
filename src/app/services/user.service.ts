// user.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders,HttpClientModule } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';

export interface User1 {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

export interface User {
  firstName: string;
  lastName: string;
  email: string;
  avatar: string;
  city:string;
  state:string;
  country:string;
  postcode:string;
}


@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = 'https://reqres.in/api/users?page=2';
  private apiUrl1 = 'https://randomuser.me/api/?results=12';

  constructor(private http: HttpClient) {}

  getUsers_(): Observable<User1[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(res => res.data as User1[]),
      catchError(err => {
        if (err.status === 401) {
          console.warn('Unauthorized request (401), returning empty array');
          return of([]); // fallback value
        }
        // rethrow other errors
        throw err;
      })
    );
  }

  getUsers() {
    return this.http.get<any>(this.apiUrl1).pipe(
      map(res =>
        res.results.map((u: any) => ({
          firstName: u.name.first,
          lastName:  u.name.last,
          email:     u.email,
          avatar:    u.picture.large,
           city:u.location.city,
  state:u.location.state,
  country:u.location.country,
  postcode:u.location.postcode
        }))
      ),
      catchError(err => {
        console.error('API Error:', err);
        return of([]); // fallback
      })
    );
  }
}
