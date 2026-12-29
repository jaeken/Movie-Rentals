import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthorisationService } from '../services/authorisation.service';

@Component({
    selector: 'app-header',
    imports: [RouterLink, RouterLinkActive],
    templateUrl: './header.html',
    styleUrl: './header.css'
})
export class Header {

    title: string = 'Movie Rentals';

    constructor(
        public authorisationService: AuthorisationService,
        private router: Router
    ) {}

    onLogoutClick(): void {
        this.authorisationService.logout();

        this.router.navigate(['/login']);
    }
}