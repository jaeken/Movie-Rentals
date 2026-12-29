import { inject } from '@angular/core';
import { CanMatchFn, Router, Routes } from '@angular/router';

import { Login } from './login/login';
import { MovieList } from './movie-list/movie-list';
import { MovieDetail } from './movie-detail/movie-detail';
import { MovieForm } from './movie-form/movie-form';

import { AuthorisationService } from './services/authorisation.service';

const loginCanMatch: CanMatchFn = () => {
    const auth = inject(AuthorisationService);
    const router = inject(Router);

    if (auth.isLoggedIn()) {
        return router.parseUrl('/rentals');
    }

    return true;
};

const loggedInCanMatch: CanMatchFn = () => {
    const auth = inject(AuthorisationService);
    const router = inject(Router);

    if (!auth.isLoggedIn()) {
        return router.parseUrl('/login');
    }

    return true;
};

const movieDetailsCanMatch: CanMatchFn = (route, segments) => {
    const auth = inject(AuthorisationService);
    const router = inject(Router);

    if (!auth.canAccessMovieDetails(segments[1].path)) {
        return router.parseUrl('/rentals');
    }

    return true;
};

const updateMovieCanMatch: CanMatchFn = () => {
    const auth = inject(AuthorisationService);
    const router = inject(Router);

    if (!auth.canUpdate()) {
        return router.parseUrl('/rentals');
    }

    return true;
};

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'rentals',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: Login,
        canMatch: [loginCanMatch]
    },
    {
        path: 'rentals',
        component: MovieList,
        canMatch: [loggedInCanMatch]
    },
    {
        path: 'add',
        component: MovieForm,
        canMatch: [loggedInCanMatch]
    },
    {
        path: 'rentals/:id/edit',
        component: MovieForm,
        canMatch: [
            loggedInCanMatch,
            movieDetailsCanMatch,
            updateMovieCanMatch
        ]
    },
    {
        path: 'rentals/:id',
        component: MovieDetail,
        canMatch: [
            loggedInCanMatch,
            movieDetailsCanMatch
        ]
    },
    {
        path: '**',
        redirectTo: 'rentals'
    }
];