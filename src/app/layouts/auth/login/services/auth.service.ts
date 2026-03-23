import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http : HttpClient,
    private jwtHelper : JwtHelperService,
    private route : Router) { }

  public isAuthenticated(): boolean {
    let token :any;
    token = localStorage.getItem('accessToken');
    if (this.jwtHelper.isTokenExpired(token)) {
      // session expired
      // toastr msg

      this.signOut();
    }
    //return !this.jwtHelper.isTokenExpired(token);
    return true;
  }

  public signOut(): void {
    // localStorage.clear();
    localStorage.removeItem('accessToken');
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    localStorage.removeItem('sub');
    localStorage.removeItem('tokenExpiration');
    localStorage.removeItem('SuperUser');
    console.log(localStorage.getItem('accessToken'));
    this.route.navigate(['']);
  }

  public login( loginpayload : any) : Observable<any>
  {
    return this.http.post<any>(`/MSFEstimates/api/auth/signin`, loginpayload).pipe(
      map((token) => {
        localStorage.setItem('accessToken', token.tokenType + ' ' + token.accessToken);

        const helper = new JwtHelperService();
        const decodeToken = helper.decodeToken(token.accessToken);

        localStorage.setItem('username',decodeToken.username);
        localStorage.setItem('role',decodeToken.role);
        localStorage.setItem('tokenExpiration',decodeToken.exp);
        console.log(decodeToken.role);
        console.log(decodeToken.sub);
        console.log(decodeToken);

        return decodeToken.accessToken;
      })
    )
  }

}
