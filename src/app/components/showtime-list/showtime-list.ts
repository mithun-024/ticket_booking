import { Component, Input, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Showtime, Theatre } from '../../models/models';
import { MockDataService } from '../../services/mock-data.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-showtime-list',
  imports: [CommonModule],
  templateUrl: './showtime-list.html',
  styleUrls: ['./showtime-list.scss'],
  standalone: true
})
export class ShowtimeListComponent implements OnInit {
  @Input() movieId!: number;
  showtimes$!: Observable<Showtime[]>;
  theatres$!: Observable<Theatre[]>;

  constructor(private mockDataService: MockDataService, private router: Router) { }

  ngOnInit(): void {
    this.showtimes$ = this.mockDataService.getShowtimes(this.movieId);
    this.theatres$ = this.mockDataService.getTheatres();
  }

  getTheatreName(theatreId: number): Observable<string | undefined> {
    return this.theatres$.pipe(
      map(theatres => theatres.find(theatre => theatre.id === theatreId)?.name)
    );
  }

  selectShowtime(showtimeId: number): void {
    this.router.navigate(['/book', showtimeId]);
  }
}