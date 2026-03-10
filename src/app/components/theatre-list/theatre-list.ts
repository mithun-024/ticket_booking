import { Component, OnInit } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Theatre } from '../../models/models';
import { MockDataService } from '../../services/mock-data.service';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-theatre-list',
  imports: [CommonModule, MatListModule],
  templateUrl: './theatre-list.html',
  styleUrl: './theatre-list.scss',
  standalone: true
})
export class TheatreListComponent implements OnInit {
  theatres$: Observable<Theatre[]> = of([]);

  constructor(private mockDataService: MockDataService) { }

  ngOnInit(): void {
    this.theatres$ = this.mockDataService.getTheatres();
  }
}
