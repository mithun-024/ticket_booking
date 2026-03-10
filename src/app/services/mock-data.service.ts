import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Movie, Theatre, Showtime, Seat, Booking } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class MockDataService {

  private movies: Movie[] = [
    {
      id: 1,
      title: 'Gladiator',
      description: 'A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.',
      cast: ['Russell Crowe', 'Joaquin Phoenix', 'Connie Nielsen'],
      duration: 155,
      rating: 8.5,
      posterUrl: 'https://m.media-amazon.com/images/M/MV5BMDliMmNhNDEtODUyOS00MjNlLTgxODEtN2U3NzIxMGVkZTA1L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg',
      genre: 'Action'
    },
    {
      id: 3,
      title: 'The Bourne Identity',
      description: 'A man is picked up by a fishing boat, bullet-riddled and suffering from amnesia, before racing to elude assassins and regain his memory.',
      cast: ['Matt Damon', 'Franka Potente', 'Chris Cooper'],
      duration: 119,
      rating: 7.9,
      posterUrl: 'https://m.media-amazon.com/images/M/MV5BM2JkNGU0ZGMtZjVjNS00NjgyLWEyOWYtZmRmZGQyN2IxZjA2XkEyXkFqcGdeQXVyNTIzOTk5ODM@._V1_SX300.jpg',
      genre: 'Action'
    },
    {
      id: 4,
      title: 'Howl\'s Moving Castle',
      description: 'When an unconfident young woman is cursed with an old body by a spiteful witch, her only chance of breaking the spell lies with a self-indulgent yet insecure young wizard and his companions in his legged, walking castle.',
      cast: ['Chieko Baisho', 'Takuya Kimura', 'Akihiro Miwa'],
      duration: 119,
      rating: 8.2,
      posterUrl: 'https://m.media-amazon.com/images/M/MV5BNmM4YTFmMmItMGE3Yy00MmRkLTlmZGEtMzZlOTQzYjk3MzA2XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg',
      genre: 'Animation'
    }
  ];

  private theatres: Theatre[] = [
    {
      id: 1,
      name: 'PVR Cinemas',
      location: 'Koramangala, Bangalore'
    },
    {
      id: 2,
      name: 'INOX',
      location: 'Jayanagar, Bangalore'
    }
  ];

  private showtimes: Showtime[] = [
    {
      id: 1,
      movieId: 1,
      theatreId: 1,
      dateTime: new Date('2026-01-22T18:00:00'),
      availableSeats: this.generateSeats(10, 10)
    },
    {
      id: 2,
      movieId: 1,
      theatreId: 1,
      dateTime: new Date('2026-01-22T21:00:00'),
      availableSeats: this.generateSeats(10, 10)
    },
    {
      id: 3,
      movieId: 3,
      theatreId: 2,
      dateTime: new Date('2026-01-22T19:00:00'),
      availableSeats: this.generateSeats(8, 8)
    }
  ];

  private bookings: Booking[] = [];

  constructor() { }

  private generateSeats(rows: number, cols: number): Seat[] {
    const seats: Seat[] = [];
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        seats.push({
          id: `${String.fromCharCode(65 + i)}${j + 1}`,
          isReserved: false
        });
      }
    }
    return seats;
  }

  getMovies(): Observable<Movie[]> {
    return of(this.movies);
  }

  getMovie(id: number): Observable<Movie | undefined> {
    return of(this.movies.find(movie => movie.id === id));
  }

  getTheatres(): Observable<Theatre[]> {
    return of(this.theatres);
  }

  getTheatre(id: number): Observable<Theatre | undefined> {
    return of(this.theatres.find(theatre => theatre.id === id));
  }

  getShowtimes(movieId: number): Observable<Showtime[]> {
    return of(this.showtimes.filter(showtime => showtime.movieId === movieId));
  }

  getShowtime(id: number): Observable<Showtime | undefined> {
    return of(this.showtimes.find(showtime => showtime.id === id));
  }

  createBooking(booking: { showtimeId: number, seats: Seat[] }): Observable<Booking> {
    const newBooking: Booking = {
      id: this.bookings.length + 1,
      showtimeId: booking.showtimeId,
      seats: booking.seats,
      totalPrice: booking.seats.length * 250, // Assuming a price of 250 per seat
      userEmail: 'test@example.com' // Placeholder for user email
    };
    this.bookings.push(newBooking);
    // update the seats in the showtime
    const showtime = this.showtimes.find(st => st.id === newBooking.showtimeId);
    if(showtime){
      booking.seats.forEach(seat => {
        const seatToUpdate = showtime.availableSeats.find(s => s.id === seat.id);
        if(seatToUpdate){
          seatToUpdate.isReserved = true;
        }
      });
    }

    return of(newBooking);
  }

  getBooking(id: number): Observable<Booking | undefined> {
    return of(this.bookings.find(booking => booking.id === id));
  }
}
