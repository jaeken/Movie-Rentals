import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthorisationService } from '../services/authorisation.service';

@Component({
    selector: 'app-login',
    imports: [ReactiveFormsModule],
    templateUrl: './login.html',
    styleUrl: './login.css'
})
export class Login implements OnInit {

    loginForm!: FormGroup;

    errorMessage: string = '';

    isSubmitting: boolean = false;

    constructor(
        private formBuilder: FormBuilder,
        private authorisationService: AuthorisationService,
        private router: Router
    ) {}

    ngOnInit(): void {

        this.loginForm = this.formBuilder.group({

            email: ['', [
                Validators.required,
                Validators.email
            ]],

            password: ['', [
                Validators.required
            ]]

        });

    }

    shouldProcessControlValidationMessages(controlName: string): boolean {

        const control = this.loginForm.get(controlName)!;

        return (control.touched || control.dirty) && control.invalid;

    }

    submitForm(): void {

        if (this.loginForm.invalid || this.isSubmitting) {
            return;
        }

        this.errorMessage = '';

        this.isSubmitting = true;

        const email = this.loginForm.value.email;

        const password = this.loginForm.value.password;

        this.authorisationService.login(email, password)
            .subscribe({

                next: () => {

                    this.isSubmitting = false;

                    this.router.navigate(['/rentals']);

                },

                error: (error: HttpErrorResponse) => {

                    this.isSubmitting = false;

                    if (error.status === 401) {

                        this.errorMessage = 'Invalid email or password.';

                    } else if (error.status === 0) {

                        this.errorMessage = 'Cannot connect to the Movie Rental API.';

                    } else {

                        this.errorMessage = 'Login failed. Please try again.';

                    }

                }

            });

    }

}