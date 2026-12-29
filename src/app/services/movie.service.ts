import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Movie } from '../dto/movie.dto';
import { MovieAddUpdate } from '../dto/movie-add-update.dto';
import { AuthorisationService, apiUrl } from './authorisation.service';

@Injectable({
    providedIn: 'root'
})
export class MovieService {

    endpoint: string = apiUrl + '/movies';

    constructor(
        private httpClient: HttpClient,
        private authorisationService: AuthorisationService
    ) {}

    private get httpHeader() {
        return {
            headers: new HttpHeaders({
                'Authorization': 'Bearer ' + this.authorisationService.getToken()
            })
        };
    }

    getMovies(): Observable<Movie[]> {
        return this.httpClient.get<Movie[]>(
            this.endpoint,
            this.httpHeader
        );
    }

    getMovieById(id: number): Observable<Movie> {
        return this.httpClient.get<Movie>(
            this.endpoint + '/' + id,
            this.httpHeader
        );
    }

    getFormats(): Observable<string[]> {
        return this.httpClient.get<string[]>(
            apiUrl + '/formats',
            this.httpHeader
        );
    }

    getGenres(): Observable<string[]> {
        return this.httpClient.get<string[]>(
            apiUrl + '/genres',
            this.httpHeader
        );
    }

    addMovie(movie: MovieAddUpdate): Observable<Movie> {
        return this.httpClient.post<Movie>(
            this.endpoint,
            movie,
            this.httpHeader
        );
    }

    updateMovie(id: number, movie: MovieAddUpdate): Observable<Movie> {
        return this.httpClient.put<Movie>(
            this.endpoint + '/' + id,
            movie,
            this.httpHeader
        );
    }

    deleteMovie(id: number): Observable<{ message: string, movie: Movie }> {
        return this.httpClient.delete<{ message: string, movie: Movie }>(
            this.endpoint + '/' + id,
            this.httpHeader
        );
    }
}