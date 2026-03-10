import { Routes } from '@angular/router';
import { MovieListComponent } from './components/movie-list/movie-list';
import { MovieDetailComponent } from './components/movie-detail/movie-detail';
import { SeatSelectionComponent } from './components/seat-selection/seat-selection';
import { BookingSummaryComponent } from './components/booking-summary/booking-summary';
import { TheatreListComponent } from './components/theatre-list/theatre-list';
import { MyBookingsComponent } from './components/my-bookings/my-bookings';

export const routes: Routes = [
    { path: 'movies', component: MovieListComponent },
    { path: 'movies/:id', component: MovieDetailComponent },
    { path: 'theatres', component: TheatreListComponent },
    { path: 'my-bookings', component: MyBookingsComponent },
    { path: 'book/:showtimeId', component: SeatSelectionComponent },
    { path: 'booking-summary/:bookingId', component: BookingSummaryComponent },
    { path: '', redirectTo: '/movies', pathMatch: 'full' }
];
