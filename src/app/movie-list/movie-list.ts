import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Movie } from '../dto/movie.dto';
import { MovieExportService } from '../services/movie-export.service';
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

    exporting: boolean = false;

    constructor(
        private movieExportService: MovieExportService,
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

    async exportMovies(format: 'excel' | 'pdf'): Promise<void> {
        if (this.exporting || this.loading || this.movies.length === 0) {
            return;
        }

        this.exporting = true;
        this.errorMessage = '';

        try {
            if (format === 'excel') {
                await this.movieExportService.exportExcel(this.movies);
            } else {
                await this.movieExportService.exportPdf(this.movies);
            }
        } catch (error) {
            this.errorMessage = 'Could not export the rentals. Please try again.';
            console.error(error);
        } finally {
            this.exporting = false;
        }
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
