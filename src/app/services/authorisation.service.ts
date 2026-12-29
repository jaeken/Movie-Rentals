import { Injectable, isDevMode } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export const apiUrl = isDevMode()
    ? 'http://localhost:3000/api'
    : 'https://jaeken-movie-rentals-api.onrender.com/api';

export interface LoginResponse {
    id: number;
    name: string;
    email: string;
    role: 'salesperson' | 'manager' | 'admin';
    token: string;
}

@Injectable({
    providedIn: 'root'
})
export class AuthorisationService {

    private currentUser: LoginResponse | null = null;

    constructor(private httpClient: HttpClient) {}

    login(email: string, password: string): Observable<LoginResponse> {
        return this.httpClient.post<LoginResponse>(
            apiUrl + '/login',
            { email, password }
        ).pipe(
            tap(response => {
                this.currentUser = response;
            })
        );
    }

    getToken(): string {
        return this.currentUser?.token ?? '';
    }

    getRole(): string {
        return this.currentUser?.role ?? '';
    }

    isLoggedIn(): boolean {
        return this.getToken() !== '';
    }

    canUpdate(): boolean {
        return this.getRole() === 'manager' || this.getRole() === 'admin';
    }

    canDelete(): boolean {
        return this.getRole() === 'admin';
    }

    canAccessMovieDetails(idValue: string): boolean {
        const id = Number(idValue);

        return this.isLoggedIn() && Number.isInteger(id) && id > 0;
    }

    logout(): void {
        this.currentUser = null;
    }
}