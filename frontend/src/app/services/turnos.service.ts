import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Turno } from '../models/turno.model';

@Injectable({
    providedIn: 'root'
})
export class TurnosService {
    private apiUrl = 'http://localhost:3000/turnos';

    constructor(private http: HttpClient) { }

    crearTurno(turno: { nombreCliente: string; tipoTramite: string; prioridad: string }): Observable<Turno> {
        return this.http.post<Turno>(this.apiUrl, turno);
    }

    obtenerTurnos(): Observable<Turno[]> {
        return this.http.get<Turno[]>(this.apiUrl);
    }

    obtenerSiguiente(): Observable<Turno> {
        return this.http.get<Turno>(`${this.apiUrl}/siguiente`);
    }
}
