
import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private http = inject(HttpClient);

  private readonly uri =
    'http://localhost:8080/realms/ecom-app-realm/protocol/openid-connect/token';

  login(username: string, password: string): Observable<any> {

    const params = new HttpParams()
      .set('grant_type', 'password')
      .set('client_id', 'angular-client')
      .set('username', username)
      .set('password', password);

    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded'
    });

    return this.http.post<any>(this.uri, params.toString(), { headers });
  }
}
