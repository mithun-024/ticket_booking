import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { Booking, Seat } from '../../models/models';
import { MockDataService } from '../../services/mock-data.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-booking-summary',
  imports: [CommonModule],
  templateUrl: './booking-summary.html',
  styleUrls: ['./booking-summary.scss'],
  standalone: true
})
export class BookingSummaryComponent implements OnInit {
  booking$!: Observable<Booking | undefined>;

  constructor(
    private route: ActivatedRoute,
    private mockDataService: MockDataService
  ) { }

  ngOnInit(): void {
    const bookingId = Number(this.route.snapshot.paramMap.get('bookingId'));
    this.booking$ = this.mockDataService.getBooking(bookingId);
  }

  getSeatIds(seats: Seat[]): string {
    return seats.map(s => s.id).join(', ');
  }
}
