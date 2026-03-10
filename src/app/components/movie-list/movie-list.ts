import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Movie } from '../../models/models';
import { MockDataService } from '../../services/mock-data.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-movie-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.scss',
  standalone: true
})
export class MovieListComponent implements OnInit {
  movies$!: Observable<Movie[]>;

  constructor(private mockDataService: MockDataService) { }

  ngOnInit(): void {
    this.movies$ = this.mockDataService.getMovies();
  }
}
44545