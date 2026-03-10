export class BaseEntity {
  id: number;

  constructor(id: number) {
    this.id = id;
  }
}

export interface Movie extends BaseEntity {
  title: string;
  description: string;
  cast: string[];
  duration: number; // in minutes
  rating: number; // out of 5
  posterUrl: string;
  genre?: string;
}

export class Movie extends BaseEntity implements Movie {
  constructor(
    id: number,
    public title: string,
    public description: string,
    public cast: string[],
    public duration: number,
    public rating: number,
    public posterUrl: string,
    public genre?: string
  ) {
    super(id);
  }
}

export interface Theatre extends BaseEntity {
  name: string;
  location: string;
}

export class Theatre extends BaseEntity implements Theatre {
  constructor(
    id: number,
    public name: string,
    public location: string
  ) {
    super(id);
  }
}

export interface Showtime extends BaseEntity {
  movieId: number;
  theatreId: number;
  dateTime: Date;
  availableSeats: Seat[];
}

export class Showtime extends BaseEntity implements Showtime {
  constructor(
    id: number,
    public movieId: number,
    public theatreId: number,
    public dateTime: Date,
    public availableSeats: Seat[]
  ) {
    super(id);
  }
}

export interface Seat {
  id: string; // e.g., 'A1', 'B5'
  isReserved: boolean;
}

export class Seat implements Seat {
  constructor(
    public id: string,
    public isReserved: boolean
  ) {}
}

export interface Booking extends BaseEntity {
  showtimeId: number;
  seats: Seat[];
  totalPrice: number;
  userEmail: string;
}

export class Booking extends BaseEntity implements Booking {
  constructor(
    id: number,
    public showtimeId: number,
    public seats: Seat[],
    public totalPrice: number,
    public userEmail: string
  ) {
    super(id);
  }
}
