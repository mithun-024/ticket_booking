import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { Movie } from '../../models/models';
import { MockDataService } from '../../services/mock-data.service';
import { CommonModule } from '@angular/common';
import { ShowtimeListComponent } from '../showtime-list/showtime-list';

@Component({
  selector: 'app-movie-detail',
  imports: [CommonModule, ShowtimeListComponent],
  templateUrl: './movie-detail.html',
  styleUrls: ['./movie-detail.scss'],
  standalone: true
})
export class MovieDetailComponent implements OnInit {
  movie$!: Observable<Movie | undefined>;

  constructor(
    private route: ActivatedRoute,
    private mockDataService: MockDataService
  ) { }

  ngOnInit(): void {
    const movieId = Number(this.route.snapshot.paramMap.get('id'));
    this.movie$ = this.mockDataService.getMovie(movieId);
  }
}