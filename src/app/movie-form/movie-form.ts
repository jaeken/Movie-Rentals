import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { forkJoin, of } from 'rxjs';

import { Movie } from '../dto/movie.dto';
import { MovieAddUpdate } from '../dto/movie-add-update.dto';
import { MovieService } from '../services/movie.service';
import { AuthorisationService } from '../services/authorisation.service';
import { customerIdValidator } from '../validators/customer-id.validator';

@Component({
    selector: 'app-movie-form',
    imports: [ReactiveFormsModule, RouterLink],
    templateUrl: './movie-form.html',
    styleUrl: './movie-form.css'
})
export class MovieForm implements OnInit {

    @Input() id?: string;

    movieForm!: FormGroup;
    formats: string[] = [];
    genres: string[] = [];
    ready = false;
    isSubmitting = false;
    errorMessage = '';

    constructor(
        private formBuilder: FormBuilder,
        private movieService: MovieService,
        private authorisationService: AuthorisationService,
        private router: Router
    ) {}

    ngOnInit(): void {
        const requiredText = [Validators.required, Validators.pattern(/\S/)];
        const wholeNumber = [Validators.required, Validators.pattern(/^[0-9]+$/)];

        this.movieForm = this.formBuilder.group({
            title: ['', requiredText],
            director: ['', requiredText],
            format: ['', Validators.required],
            genre: ['', Validators.required],
            releaseYear: [null, wholeNumber],
            rentalPrice: [null, [Validators.required, Validators.min(0)]],
            availableUnits: [null, wholeNumber],
            customerId: ['', [Validators.required, customerIdValidator()]],
            customerFirstName: ['', requiredText],
            customerLastName: ['', requiredText],
            customerContact: ['', [Validators.required, Validators.pattern(/^[0-9]{8,}$/)]],
            customerEmail: ['', [Validators.required, Validators.email]]
        });

        this.loadFormData();
    }

    loadFormData(): void {
        forkJoin({
            formats: this.movieService.getFormats(),
            genres: this.movieService.getGenres(),
            movie: this.id ? this.movieService.getMovieById(Number(this.id)) : of(null)
        }).subscribe({
            next: (data) => {
                this.formats = data.formats;
                this.genres = data.genres;

                if (!this.formats.length || !this.genres.length) {
                    this.errorMessage = 'No formats or genres are available.';
                    return;
                }

                if (data.movie) {
                    this.movieForm.patchValue(data.movie);
                }

                this.ready = true;
            },
            error: (error: HttpErrorResponse) => this.handleError(error)
        });
    }

    shouldProcessControlValidationMessages(controlName: string): boolean {
        const control = this.movieForm.get(controlName)!;
        return (control.touched || control.dirty) && control.invalid;
    }

    submitForm(): void {
        if (!this.ready || this.movieForm.invalid || this.isSubmitting) {
            return;
        }

        if (this.id) {
            if (!this.authorisationService.canUpdate()) {
                this.errorMessage = 'You cannot update this rental.';
                return;
            }

            if (!confirm('Save changes to this rental?')) {
                return;
            }
        }

        const v = this.movieForm.value;

        const movie = new MovieAddUpdate(
            v.title,
            v.director,
            v.format,
            v.genre,
            v.releaseYear,
            v.rentalPrice,
            v.availableUnits,
            v.customerId,
            v.customerFirstName,
            v.customerLastName,
            v.customerContact,
            v.customerEmail
        );

        this.isSubmitting = true;
        this.errorMessage = '';

        const request = this.id
            ? this.movieService.updateMovie(Number(this.id), movie)
            : this.movieService.addMovie(movie);

        request.subscribe({
            next: (response: Movie) => {
                this.router.navigate(['/rentals', response.id]);
            },
            error: (error: HttpErrorResponse) => this.handleError(error)
        });
    }

    private handleError(error: HttpErrorResponse): void {
        this.isSubmitting = false;

        if (error.status === 401) {
            this.authorisationService.logout();
            this.router.navigate(['/login']);
        } else if (error.status === 403) {
            this.errorMessage = 'You do not have permission for this action.';
        } else if (error.status === 404) {
            this.errorMessage = 'The requested rental could not be found.';
        } else {
            this.errorMessage = 'Request failed. Check the API connection and try again.';
        }
    }
}
