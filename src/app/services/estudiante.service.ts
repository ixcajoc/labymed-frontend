import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EstudianteService {

  private url = "http://localhost:3000/api/estudiantes";

  constructor(
    private http: HttpClient,
    private router: Router,
  ) { }

  
  getAllEstudiantes(): Observable<any> {
    
    return this.http.get<any>("http://localhost:3000/api/estudiantes");
  }
}
