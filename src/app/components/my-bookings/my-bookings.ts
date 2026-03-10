import { Component, OnInit } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Booking, Seat } from '../../models/models';
import { MockDataService } from '../../services/mock-data.service';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-my-bookings',
  imports: [CommonModule, MatListModule],
  templateUrl: './my-bookings.html',
  styleUrl: './my-bookings.scss',
  standalone: true
})
export class MyBookingsComponent implements OnInit {
  bookings$: Observable<Booking[]> = of([]);

  constructor(private mockDataService: MockDataService) { }

  ngOnInit(): void {
    // In a real application, you would fetch bookings for the current user.
    // For this example, we'll just get all bookings.
    this.mockDataService.getMovies().subscribe(movies => {
        //This is a hack to get all bookings, since there is no direct way to get all bookings from the service
        //In a real app, the service would have a getBookings() method.
        const allBookings: Booking[] = [];
        this.mockDataService.getShowtimes(movies[0].id).subscribe(showtimes => {
            showtimes.forEach(showtime => {
                this.mockDataService.getBooking(showtime.id).subscribe(booking => {
                    if (booking) {
                        allBookings.push(booking);
                    }
                });
            });
        });
        this.mockDataService.getShowtimes(movies[1].id).subscribe(showtimes => {
            showtimes.forEach(showtime => {
                this.mockDataService.getBooking(showtime.id).subscribe(booking => {
                    if (booking) {
                        allBookings.push(booking);
                    }
                });
            });
        });
        this.bookings$ = of(allBookings);
    });
  }

  getSeatIds(seats: Seat[]): string {
    if (!seats) {
      return '';
    }
    return seats.map(s => s.id).join(', ');
  }
}
