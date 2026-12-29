import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Movie } from '../dto/movie.dto';
import { MovieService } from '../services/movie.service';
import { AuthorisationService } from '../services/authorisation.service';

@Component({
    selector: 'app-movie-list',
    imports: [RouterLink],
    templateUrl: './movie-list.html',
    styleUrl: './movie-list.css'
})
export class MovieList implements OnInit {

    movies: Movie[] = [];

    loading: boolean = true;

    errorMessage: string = '';

    constructor(
        private movieService: MovieService,
        public authorisationService: AuthorisationService
    ) {}

    ngOnInit(): void {

        this.initialiseMovies();

    }

    initialiseMovies(): void {

        this.loading = true;

        this.errorMessage = '';

        this.movieService.getMovies().subscribe({

            next: (response: Movie[]) => {

                this.movies = response;

                this.loading = false;

            },

            error: (error: HttpErrorResponse) => {

                this.loading = false;

                this.errorMessage = error.status === 401
                    ? 'Your session has expired. Log out and sign in again.'
                    : 'Could not load rentals. Check the backend connection.';

            }

        });

    }

    deleteMovie(movie: Movie): void {

        if (!this.authorisationService.canDelete()) {

            return;

        }

        if (!confirm('Delete ' + movie.title + '?')) {

            return;

        }

        this.movieService.deleteMovie(movie.id).subscribe({

            next: () => {

                this.initialiseMovies();

            },

            error: () => {

                this.errorMessage = 'Could not delete the rental.';

            }

        });

    }

}