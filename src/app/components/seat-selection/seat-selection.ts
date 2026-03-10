import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Seat, Showtime } from '../../models/models';
import { MockDataService } from '../../services/mock-data.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-seat-selection',
  imports: [CommonModule],
  templateUrl: './seat-selection.html',
  styleUrls: ['./seat-selection.scss'],
  standalone: true,
})
export class SeatSelectionComponent implements OnInit {
  showtime$!: Observable<Showtime | undefined>;
  selectedSeats: Seat[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private mockDataService: MockDataService
  ) {}

  ngOnInit(): void {
    const showtimeId = Number(this.route.snapshot.paramMap.get('showtimeId'));
    this.showtime$ = this.mockDataService.getShowtime(showtimeId);
  }

  toggleSeatSelection(seat: Seat): void {
    if (seat.isReserved) {
      return;
    }
    const index = this.selectedSeats.findIndex((s) => s.id === seat.id);
    if (index > -1) {
      this.selectedSeats.splice(index, 1);
    } else {
      this.selectedSeats.push(seat);
    }
  }

  isSeatSelected(seat: Seat): boolean {
    return this.selectedSeats.some((s) => s.id === seat.id);
  }

  bookSeats(): void {
    const showtimeId = Number(this.route.snapshot.paramMap.get('showtimeId'));
    this.mockDataService
      .createBooking({ showtimeId, seats: this.selectedSeats })
      .subscribe((booking) => {
        this.router.navigate(['/booking-summary', booking.id]);
      });
  }
}