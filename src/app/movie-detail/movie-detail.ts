import { Component, Input, OnInit } from '@angular/core';
import { CurrencyPipe, LowerCasePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';

import { Movie } from '../dto/movie.dto';
import { MovieService } from '../services/movie.service';
import { AuthorisationService } from '../services/authorisation.service';
import { StockStatusPipe } from '../pipes/stock-status.pipe';

@Component({
    selector: 'app-movie-detail',
    imports: [
        RouterLink,
        LowerCasePipe,
        CurrencyPipe,
        StockStatusPipe
    ],
    templateUrl: './movie-detail.html',
    styleUrl: './movie-detail.css'
})
export class MovieDetail implements OnInit {

    @Input()
    id!: string;

    movie?: Movie;

    errorMessage: string = '';

    deleting: boolean = false;

    constructor(
        private movieService: MovieService,
        private router: Router,
        public authorisationService: AuthorisationService
    ) {}

    ngOnInit(): void {

        this.movieService.getMovieById(Number(this.id))
            .subscribe({

                next: (response: Movie) => {

                    this.movie = response;

                },

                error: (error: HttpErrorResponse) => {

                    this.handleError(error);

                }

            });

    }

    onBackButtonClick(): void {

        this.router.navigate(['/rentals']);

    }

    deleteMovie(): void {

        if (!this.movie || this.deleting ||
            !this.authorisationService.canDelete()) {

            return;

        }

        if (!confirm('Delete ' + this.movie.title + '?')) {

            return;

        }

        this.deleting = true;

        this.errorMessage = '';

        this.movieService.deleteMovie(this.movie.id)
            .subscribe({

                next: () => {

                    this.onBackButtonClick();

                },

                error: (error: HttpErrorResponse) => {

                    this.deleting = false;

                    this.handleError(error);

                }

            });

    }

    private handleError(error: HttpErrorResponse): void {

        if (error.status === 401) {

            this.authorisationService.logout();

            this.router.navigate(['/login']);

        } else if (error.status === 404) {

            this.movie = undefined;

            this.errorMessage = 'This rental could not be found.';

        } else if (error.status === 403) {

            this.errorMessage = 'You do not have permission for this action.';

        } else {

            this.errorMessage = 'Request failed. Check the API connection and try again.';

        }

    }

}