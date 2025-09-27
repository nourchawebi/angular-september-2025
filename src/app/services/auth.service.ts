import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {Router} from "@angular/router";
import {JwtHelperService} from "@auth0/angular-jwt";
import {authenticationRequest} from "../models/authentication-request";
import {authenticationResponsee} from "../models/authentication-response";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
private userPayload:any;
  constructor(private http:HttpClient,private router:Router) {
this.userPayload= this.decodedToken();
  }
  private jwtHelper:JwtHelperService=new JwtHelperService();
  private baseUrl:string='http://localhost:8082/api/auth/login'
  login(authRequest:authenticationRequest){
    return this.http.post<authenticationResponsee>(`${this.baseUrl}`, authRequest)
  }
  getToken(){
    return localStorage.getItem('token')
  }
  decodedToken(){
    const token = this.getToken()!;
    return this.jwtHelper.decodeToken(token);
  }
  createAuthorization(){
    const token= this.getToken();
    return {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`
      })
    }
  }
}
